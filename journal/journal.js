(()=>{var Nu=Object.defineProperty;var Fu=(s,e)=>{for(var t in e)Nu(s,t,{get:e[t],enumerable:!0})};var Ou=0,bc=1,Bu=2;var Dh=1,zu=2,Ti=3,Yi=0,Ft=1,Ai=2,mi=0,ns=1,Gr=2,Mc=3,Sc=4,kl=5,xn=100,Hu=101,ku=102,Vu=103,Gu=104,Wu=200,Vl=201,ju=202,qu=203,fo=204,Os=205,Xu=206,$u=207,Yu=208,Ju=209,Zu=210,Ku=211,Qu=212,ed=213,td=214,po=0,mo=1,go=2,os=3,vo=4,xo=5,_o=6,yo=7,Lh=0,id=1,nd=2,Xi=0,sd=1,rd=2,ad=3,od=4,ld=5,cd=6,hd=7;var Uh=300,ls=301,cs=302,bo=303,Mo=304,fa=306,So=1e3,yn=1001,wo=1002,jt=1003,ud=1004;var cr=1005;var fi=1006,Pa=1007;var bn=1008;var Pi=1009,Nh=1010,Fh=1011,Bs=1012,Gl=1013,Mn=1014,pi=1015,Lt=1016,Wl=1017,jl=1018,hs=1020,Oh=35902,Bh=1021,zh=1022,ai=1023,Hh=1024,kh=1025,ss=1026,us=1027,ql=1028,Xl=1029,Vh=1030,$l=1031;var Yl=1033,Br=33776,zr=33777,Hr=33778,kr=33779,Eo=35840,To=35841,Ao=35842,Co=35843,Ro=36196,Po=37492,Io=37496,Do=37808,Lo=37809,Uo=37810,No=37811,Fo=37812,Oo=37813,Bo=37814,zo=37815,Ho=37816,ko=37817,Vo=37818,Go=37819,Wo=37820,jo=37821,Vr=36492,qo=36494,Xo=36495,Gh=36283,$o=36284,Yo=36285,Jo=36286;var Wr=2300,Zo=2301,Ia=2302,wc=2400,Ec=2401,Tc=2402;var dd=3200,fd=3201;var Wh=0,pd=1,ji="",Jt="srgb",tn="srgb-linear",pa="linear",et="srgb";var On=7680;var Ac=519,md=512,gd=513,vd=514,jh=515,xd=516,_d=517,yd=518,bd=519,Ko=35044;var Cc="300 es",Ci=2e3,jr=2001,Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Da=Math.PI/180,Qo=180/Math.PI;function $i(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ct[s&255]+Ct[s>>8&255]+Ct[s>>16&255]+Ct[s>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]).toLowerCase()}function Pt(s,e,t){return Math.max(e,Math.min(t,s))}function Md(s,e){return(s%e+e)%e}function La(s,e,t){return(1-t)*s+t*e}function di(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var te=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class s{constructor(e,t,i,n,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],b=n[1],_=n[4],x=n[7],R=n[2],T=n[5],C=n[8];return r[0]=a*v+o*b+l*R,r[3]=a*m+o*_+l*T,r[6]=a*p+o*x+l*C,r[1]=c*v+h*b+d*R,r[4]=c*m+h*_+d*T,r[7]=c*p+h*x+d*C,r[2]=u*v+f*b+g*R,r[5]=u*m+f*_+g*T,r[8]=u*p+f*x+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(n*c-h*i)*v,e[2]=(o*i-n*a)*v,e[3]=u*v,e[4]=(h*t-n*l)*v,e[5]=(n*r-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ua.makeScale(e,t)),this}rotate(e){return this.premultiply(Ua.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ua=new Ne;function qh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function qr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Sd(){let s=qr("canvas");return s.style.display="block",s}var Rc={};function Ds(s){s in Rc||(Rc[s]=!0,console.warn(s))}function wd(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Ed(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Td(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Xe={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===et&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===et&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?pa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function rs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Pc=[.64,.33,.3,.6,.15,.06],Ic=[.2126,.7152,.0722],Dc=[.3127,.329],Lc=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xe.define({[tn]:{primaries:Pc,whitePoint:Dc,transfer:pa,toXYZ:Lc,fromXYZ:Uc,luminanceCoefficients:Ic,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:Pc,whitePoint:Dc,transfer:et,toXYZ:Lc,fromXYZ:Uc,luminanceCoefficients:Ic,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}});var Bn,el=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bn===void 0&&(Bn=qr("canvas")),Bn.width=e.width,Bn.height=e.height;let i=Bn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Bn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ad=0,Xr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Na(n[a].image)):r.push(Na(n[a]))}else r=Na(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Na(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?el.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cd=0,Ot=class s extends Ji{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=yn,n=yn,r=fi,a=bn,o=ai,l=Pi,c=s.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=$i(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case So:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case So:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Uh;Ot.DEFAULT_ANISOTROPY=1;var Je=class s{constructor(e=0,t=0,i=0,n=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(f+1)/2,R=(p+1)/2,T=(h+u)/4,C=(d+v)/4,I=(g+m)/4;return _>x&&_>R?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=T/i,r=C/i):x>R?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=T/n,r=I/n):R<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(R),i=C/r,n=I/r),this.set(i,n,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends Ji{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ot(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Xr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xt=class extends tl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},$r=class extends Ot{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=jt,this.minFilter=jt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends Ot{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=jt,this.minFilter=jt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==u||c!==f||h!==g){let m=1-o,p=l*u+c*f+h*g+d*v,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let R=Math.sqrt(_),T=Math.atan2(R,p*b);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}let x=o*b;if(l=l*m+u*x,c=c*m+f*x,h=h*m+g*x,d=d*m+v*x,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fa=new A,Nc=new gi,Ii=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hr.copy(i.boundingBox)),hr.applyMatrix4(e.matrixWorld),this.union(hr)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ms),ur.subVectors(this.max,Ms),zn.subVectors(e.a,Ms),Hn.subVectors(e.b,Ms),kn.subVectors(e.c,Ms),zi.subVectors(Hn,zn),Hi.subVectors(kn,Hn),un.subVectors(zn,kn);let t=[0,-zi.z,zi.y,0,-Hi.z,Hi.y,0,-un.z,un.y,zi.z,0,-zi.x,Hi.z,0,-Hi.x,un.z,0,-un.x,-zi.y,zi.x,0,-Hi.y,Hi.x,0,-un.y,un.x,0];return!Oa(t,zn,Hn,kn,ur)||(t=[1,0,0,0,1,0,0,0,1],!Oa(t,zn,Hn,kn,ur))?!1:(dr.crossVectors(zi,Hi),t=[dr.x,dr.y,dr.z],Oa(t,zn,Hn,kn,ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},bi=[new A,new A,new A,new A,new A,new A,new A,new A],ni=new A,hr=new Ii,zn=new A,Hn=new A,kn=new A,zi=new A,Hi=new A,un=new A,Ms=new A,ur=new A,dr=new A,dn=new A;function Oa(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){dn.fromArray(s,r);let o=n.x*Math.abs(dn.x)+n.y*Math.abs(dn.y)+n.z*Math.abs(dn.z),l=e.dot(dn),c=t.dot(dn),h=i.dot(dn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rd=new Ii,Ss=new A,Ba=new A,Zi=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Rd.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);let t=Ss.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ss,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(Ba)),this.expandByPoint(Ss.copy(e.center).sub(Ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mi=new A,za=new A,fr=new A,ki=new A,Ha=new A,pr=new A,ka=new A,zs=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){za.copy(e).add(t).multiplyScalar(.5),fr.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(za);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fr),o=ki.dot(this.direction),l=-ki.dot(fr),c=ki.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(za).addScaledVector(fr,u),f}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let i=Mi.dot(this.direction),n=Mi.dot(Mi)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,n,r){Ha.subVectors(t,e),pr.subVectors(i,e),ka.crossVectors(Ha,pr);let a=this.direction.dot(ka),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ki.subVectors(this.origin,e);let l=o*this.direction.dot(pr.crossVectors(ki,pr));if(l<0)return null;let c=o*this.direction.dot(Ha.cross(ki));if(c<0||l+c>a)return null;let h=-o*ki.dot(ka);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class s{constructor(e,t,i,n,r,a,o,l,c,h,d,u,f,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,d,u,f,g,v,m)}set(e,t,i,n,r,a,o,l,c,h,d,u,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Vn.setFromMatrixColumn(e,0).length(),r=1/Vn.setFromMatrixColumn(e,1).length(),a=1/Vn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,v=c*d;t[0]=u+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pd,e,Id)}lookAt(e,t,i){let n=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Vi.crossVectors(i,Vt),Vi.lengthSq()===0&&(Math.abs(i.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Vi.crossVectors(i,Vt)),Vi.normalize(),mr.crossVectors(Vt,Vi),n[0]=Vi.x,n[4]=mr.x,n[8]=Vt.x,n[1]=Vi.y,n[5]=mr.y,n[9]=Vt.y,n[2]=Vi.z,n[6]=mr.z,n[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],b=i[3],_=i[7],x=i[11],R=i[15],T=n[0],C=n[4],I=n[8],w=n[12],S=n[1],P=n[5],H=n[9],O=n[13],V=n[2],Y=n[6],W=n[10],Q=n[14],G=n[3],se=n[7],he=n[11],be=n[15];return r[0]=a*T+o*S+l*V+c*G,r[4]=a*C+o*P+l*Y+c*se,r[8]=a*I+o*H+l*W+c*he,r[12]=a*w+o*O+l*Q+c*be,r[1]=h*T+d*S+u*V+f*G,r[5]=h*C+d*P+u*Y+f*se,r[9]=h*I+d*H+u*W+f*he,r[13]=h*w+d*O+u*Q+f*be,r[2]=g*T+v*S+m*V+p*G,r[6]=g*C+v*P+m*Y+p*se,r[10]=g*I+v*H+m*W+p*he,r[14]=g*w+v*O+m*Q+p*be,r[3]=b*T+_*S+x*V+R*G,r[7]=b*C+_*P+x*Y+R*se,r[11]=b*I+_*H+x*W+R*he,r[15]=b*w+_*O+x*Q+R*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*d-n*c*d-r*o*u+i*c*u+n*o*f-i*l*f)+v*(+t*l*f-t*c*u+r*a*u-n*a*f+n*c*h-r*l*h)+m*(+t*c*d-t*o*f-r*a*d+i*a*f+r*o*h-i*c*h)+p*(-n*o*h-t*l*d+t*o*u+n*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],b=d*m*c-v*u*c+v*l*f-o*m*f-d*l*p+o*u*p,_=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,x=h*v*c-g*d*c+g*o*f-a*v*f-h*o*p+a*d*p,R=g*d*l-h*v*l-g*o*u+a*v*u+h*o*m-a*d*m,T=t*b+i*_+n*x+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=b*C,e[1]=(v*u*r-d*m*r-v*n*f+i*m*f+d*n*p-i*u*p)*C,e[2]=(o*m*r-v*l*r+v*n*c-i*m*c-o*n*p+i*l*p)*C,e[3]=(d*l*r-o*u*r-d*n*c+i*u*c+o*n*f-i*l*f)*C,e[4]=_*C,e[5]=(h*m*r-g*u*r+g*n*f-t*m*f-h*n*p+t*u*p)*C,e[6]=(g*l*r-a*m*r-g*n*c+t*m*c+a*n*p-t*l*p)*C,e[7]=(a*u*r-h*l*r+h*n*c-t*u*c-a*n*f+t*l*f)*C,e[8]=x*C,e[9]=(g*d*r-h*v*r-g*i*f+t*v*f+h*i*p-t*d*p)*C,e[10]=(a*v*r-g*o*r+g*i*c-t*v*c-a*i*p+t*o*p)*C,e[11]=(h*o*r-a*d*r-h*i*c+t*d*c+a*i*f-t*o*f)*C,e[12]=R*C,e[13]=(h*v*n-g*d*n+g*i*u-t*v*u-h*i*m+t*d*m)*C,e[14]=(g*o*n-a*v*n-g*i*l+t*v*l+a*i*m-t*o*m)*C,e[15]=(a*d*n-h*o*n+h*i*l-t*d*l-a*i*u+t*o*u)*C,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,v=a*h,m=a*d,p=o*d,b=l*c,_=l*h,x=l*d,R=i.x,T=i.y,C=i.z;return n[0]=(1-(v+p))*R,n[1]=(f+x)*R,n[2]=(g-_)*R,n[3]=0,n[4]=(f-x)*T,n[5]=(1-(u+p))*T,n[6]=(m+b)*T,n[7]=0,n[8]=(g+_)*C,n[9]=(m-b)*C,n[10]=(1-(u+v))*C,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,r=Vn.set(n[0],n[1],n[2]).length(),a=Vn.set(n[4],n[5],n[6]).length(),o=Vn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],si.copy(this);let c=1/r,h=1/a,d=1/o;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,t.setFromRotationMatrix(si),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=Ci){let l=this.elements,c=2*r/(t-e),h=2*r/(i-n),d=(t+e)/(t-e),u=(i+n)/(i-n),f,g;if(o===Ci)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===jr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=Ci){let l=this.elements,c=1/(t-e),h=1/(i-n),d=1/(a-r),u=(t+e)*c,f=(i+n)*h,g,v;if(o===Ci)g=(a+r)*d,v=-2*d;else if(o===jr)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Vn=new A,si=new ke,Pd=new A(0,0,0),Id=new A(1,1,1),Vi=new A,mr=new A,Vt=new A,Fc=new ke,Oc=new gi,vi=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dd=0,Bc=new A,Gn=new gi,Si=new ke,gr=new A,ws=new A,Ld=new A,Ud=new gi,zc=new A(1,0,0),Hc=new A(0,1,0),kc=new A(0,0,1),Vc={type:"added"},Nd={type:"removed"},Wn={type:"childadded",child:null},Va={type:"childremoved",child:null},Bt=class s extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new A,t=new vi,i=new gi,n=new A(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ke},normalMatrix:{value:new Ne}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gn.setFromAxisAngle(e,t),this.quaternion.multiply(Gn),this}rotateOnWorldAxis(e,t){return Gn.setFromAxisAngle(e,t),this.quaternion.premultiply(Gn),this}rotateX(e){return this.rotateOnAxis(zc,e)}rotateY(e){return this.rotateOnAxis(Hc,e)}rotateZ(e){return this.rotateOnAxis(kc,e)}translateOnAxis(e,t){return Bc.copy(e).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zc,e)}translateY(e){return this.translateOnAxis(Hc,e)}translateZ(e){return this.translateOnAxis(kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?gr.copy(e):gr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(ws,gr,this.up):Si.lookAt(gr,ws,this.up),this.quaternion.setFromRotationMatrix(Si),n&&(Si.extractRotation(n.matrixWorld),Gn.setFromRotationMatrix(Si),this.quaternion.premultiply(Gn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vc),Wn.child=e,this.dispatchEvent(Wn),Wn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nd),Va.child=e,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vc),Wn.child=e,this.dispatchEvent(Wn),Wn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,Ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Bt.DEFAULT_UP=new A(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new A,wi=new A,Ga=new A,Ei=new A,jn=new A,qn=new A,Gc=new A,Wa=new A,ja=new A,qa=new A,Xa=new Je,$a=new Je,Ya=new Je,qi=class s{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ri.subVectors(e,t),n.cross(ri);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){ri.subVectors(n,t),wi.subVectors(i,t),Ga.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(wi),l=ri.dot(Ga),c=wi.dot(wi),h=wi.dot(Ga),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return Xa.setScalar(0),$a.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(e,t),$a.fromBufferAttribute(e,i),Ya.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Xa,r.x),a.addScaledVector($a,r.y),a.addScaledVector(Ya,r.z),a}static isFrontFacing(e,t,i,n){return ri.subVectors(i,t),wi.subVectors(e,t),ri.cross(wi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),ri.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;jn.subVectors(n,i),qn.subVectors(r,i),Wa.subVectors(e,i);let l=jn.dot(Wa),c=qn.dot(Wa);if(l<=0&&c<=0)return t.copy(i);ja.subVectors(e,n);let h=jn.dot(ja),d=qn.dot(ja);if(h>=0&&d<=h)return t.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(jn,a);qa.subVectors(e,r);let f=jn.dot(qa),g=qn.dot(qa);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(qn,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Gc.subVectors(r,n),o=(d-h)/(d-h+(f-g)),t.copy(n).addScaledVector(Gc,o);let p=1/(m+v+u);return a=v*p,o=u*p,t.copy(i).addScaledVector(jn,a).addScaledVector(qn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Ja(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Xe.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Xe.workingColorSpace){if(e=Md(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ja(a,r,e+1/3),this.g=Ja(a,r,e),this.b=Ja(a,r,e-1/3)}return Xe.toWorkingColorSpace(this,n),this}setStyle(e,t=Jt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=Xh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return Xe.fromWorkingColorSpace(Rt.copy(this),e),Math.round(Pt(Rt.r*255,0,255))*65536+Math.round(Pt(Rt.g*255,0,255))*256+Math.round(Pt(Rt.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.fromWorkingColorSpace(Rt.copy(this),t);let i=Rt.r,n=Rt.g,r=Rt.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Jt){Xe.fromWorkingColorSpace(Rt.copy(this),e);let t=Rt.r,i=Rt.g,n=Rt.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(vr);let i=La(Gi.h,vr.h,t),n=La(Gi.s,vr.s,t),r=La(Gi.l,vr.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new ye;ye.NAMES=Xh;var Fd=0,Di=class extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=$i(),this.name="",this.blending=ns,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fo,this.blendDst=Os,this.blendEquation=xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=On,this.stencilZFail=On,this.stencilZPass=On,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fo&&(i.blendSrc=this.blendSrc),this.blendDst!==Os&&(i.blendDst=this.blendDst),this.blendEquation!==xn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==On&&(i.stencilFail=this.stencilFail),this.stencilZFail!==On&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==On&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Et=class extends Di{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var gt=new A,xr=new te,wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ko,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),n=tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),n=tt(n,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ko&&(e.usage=this.usage),e}};var Yr=class extends wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Jr=class extends wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Od=0,Yt=new ke,Za=new Bt,Xn=new A,Gt=new Ii,Es=new Ii,Mt=new A,mt=class s extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qh(e)?Jr:Yr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ne().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yt.makeRotationFromQuaternion(e),this.applyMatrix4(Yt),this}rotateX(e){return Yt.makeRotationX(e),this.applyMatrix4(Yt),this}rotateY(e){return Yt.makeRotationY(e),this.applyMatrix4(Yt),this}rotateZ(e){return Yt.makeRotationZ(e),this.applyMatrix4(Yt),this}translate(e,t,i){return Yt.makeTranslation(e,t,i),this.applyMatrix4(Yt),this}scale(e,t,i){return Yt.makeScale(e,t,i),this.applyMatrix4(Yt),this}lookAt(e){return Za.lookAt(e),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xn).negate(),this.translate(Xn.x,Xn.y,Xn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{for(let i=0,n=t.count;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Gt.setFromBufferAttribute(r),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let i=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(Mt.addVectors(Gt.min,Es.min),Gt.expandByPoint(Mt),Mt.addVectors(Gt.max,Es.max),Gt.expandByPoint(Mt)):(Gt.expandByPoint(Es.min),Gt.expandByPoint(Es.max))}Gt.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Mt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Mt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mt.fromBufferAttribute(o,c),l&&(Xn.fromBufferAttribute(e,c),Mt.add(Xn)),n=Math.max(n,i.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new A,l[I]=new A;let c=new A,h=new A,d=new A,u=new te,f=new te,g=new te,v=new A,m=new A;function p(I,w,S){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,S),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),o[I].add(v),o[w].add(v),o[S].add(v),l[I].add(m),l[w].add(m),l[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,w=b.length;I<w;++I){let S=b[I],P=S.start,H=S.count;for(let O=P,V=P+H;O<V;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let _=new A,x=new A,R=new A,T=new A;function C(I){R.fromBufferAttribute(n,I),T.copy(R);let w=o[I];_.copy(w),_.sub(R.multiplyScalar(R.dot(w))).normalize(),x.crossVectors(T,w);let P=x.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,P)}for(let I=0,w=b.length;I<w;++I){let S=b[I],P=S.start,H=S.count;for(let O=P,V=P+H;O<V;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,d=new A;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)n.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new wt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wc=new ke,fn=new zs,_r=new Zi,jc=new A,yr=new A,br=new A,Mr=new A,Ka=new A,Sr=new A,qc=new A,wr=new A,Me=class extends Bt{constructor(e=new mt,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){Sr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Ka.fromBufferAttribute(d,e),a?Sr.addScaledVector(Ka,h):Sr.addScaledVector(Ka.sub(t),h))}t.add(Sr)}return t}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_r.copy(i.boundingSphere),_r.applyMatrix4(r),fn.copy(e.ray).recast(e.near),!(_r.containsPoint(fn.origin)===!1&&(fn.intersectSphere(_r,jc)===null||fn.origin.distanceToSquared(jc)>(e.far-e.near)**2))&&(Wc.copy(r).invert(),fn.copy(e.ray).applyMatrix4(Wc),!(i.boundingBox!==null&&fn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fn)))}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,R=_;x<R;x+=3){let T=o.getX(x),C=o.getX(x+1),I=o.getX(x+2);n=Er(this,p,e,i,c,h,d,T,C,I),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let b=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);n=Er(this,a,e,i,c,h,d,b,_,x),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,R=_;x<R;x+=3){let T=x,C=x+1,I=x+2;n=Er(this,p,e,i,c,h,d,T,C,I),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let b=m,_=m+1,x=m+2;n=Er(this,a,e,i,c,h,d,b,_,x),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function Bd(s,e,t,i,n,r,a,o){let l;if(e.side===Ft?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===Yi,o),l===null)return null;wr.copy(o),wr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(wr);return c<t.near||c>t.far?null:{distance:c,point:wr.clone(),object:s}}function Er(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,yr),s.getVertexPosition(l,br),s.getVertexPosition(c,Mr);let h=Bd(s,e,t,i,yr,br,Mr,qc);if(h){let d=new A;qi.getBarycoord(qc,yr,br,Mr,d),n&&(h.uv=qi.getInterpolatedAttribute(n,o,l,c,d,new te)),r&&(h.uv1=qi.getInterpolatedAttribute(r,o,l,c,d,new te)),a&&(h.normal=qi.getInterpolatedAttribute(a,o,l,c,d,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new A,materialIndex:0};qi.getNormal(yr,br,Mr,u.normal),h.face=u,h.barycoord=d}return h}var zt=class s extends mt{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,r,4),g("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2));function g(v,m,p,b,_,x,R,T,C,I,w){let S=x/C,P=R/I,H=x/2,O=R/2,V=T/2,Y=C+1,W=I+1,Q=0,G=0,se=new A;for(let he=0;he<W;he++){let be=he*P-O;for(let ze=0;ze<Y;ze++){let nt=ze*S-H;se[v]=nt*b,se[m]=be*_,se[p]=V,c.push(se.x,se.y,se.z),se[v]=0,se[m]=0,se[p]=T>0?1:-1,h.push(se.x,se.y,se.z),d.push(ze/C),d.push(1-he/I),Q+=1}}for(let he=0;he<I;he++)for(let be=0;be<C;be++){let ze=u+be+Y*he,nt=u+be+Y*(he+1),q=u+(be+1)+Y*(he+1),ee=u+(be+1)+Y*he;l.push(ze,nt,ee),l.push(nt,q,ee),G+=6}o.addGroup(f,G,w),f+=G,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ds(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Dt(s){let e={};for(let t=0;t<s.length;t++){let i=ds(s[t]);for(let n in i)e[n]=i[n]}return e}function zd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function $h(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var nn={clone:ds,merge:Dt},Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends Di{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Zr=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new A,Xc=new te,$c=new te,St=class extends Zr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Xc,$c),t.subVectors($c,Xc)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Da*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$n=-90,Yn=1,nl=class extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new St($n,Yn,e,t);n.layers=this.layers,this.add(n);let r=new St($n,Yn,e,t);r.layers=this.layers,this.add(r);let a=new St($n,Yn,e,t);a.layers=this.layers,this.add(a);let o=new St($n,Yn,e,t);o.layers=this.layers,this.add(o);let l=new St($n,Yn,e,t);l.layers=this.layers,this.add(l);let c=new St($n,Yn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Kr=class extends Ot{constructor(e,t,i,n,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ls,super(e,t,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sl=class extends xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Kr(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new zt(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ft,blending:mi});r.uniforms.tEquirect.value=t;let a=new Me(n,r),o=t.minFilter;return t.minFilter===bn&&(t.minFilter=fi),new nl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},Qa=new A,Vd=new A,Gd=new Ne,Wt=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Qa.subVectors(i,t).cross(Vd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Qa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Gd.getNormalMatrix(e),n=this.coplanarPoint(Qa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pn=new Zi,Tr=new A,ks=class{constructor(e=new Wt,t=new Wt,i=new Wt,n=new Wt,r=new Wt,a=new Wt){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci){let i=this.planes,n=e.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],b=n[13],_=n[14],x=n[15];if(i[0].setComponents(l-r,u-c,m-f,x-p).normalize(),i[1].setComponents(l+r,u+c,m+f,x+p).normalize(),i[2].setComponents(l+a,u+h,m+g,x+b).normalize(),i[3].setComponents(l-a,u-h,m-g,x-b).normalize(),i[4].setComponents(l-o,u-d,m-v,x-_).normalize(),t===Ci)i[5].setComponents(l+o,u+d,m+v,x+_).normalize();else if(t===jr)i[5].setComponents(o,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pn)}intersectsSprite(e){return pn.center.set(0,0,0),pn.radius=.7071067811865476,pn.applyMatrix4(e.matrixWorld),this.intersectsSphere(pn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Tr.x=n.normal.x>0?e.max.x:e.min.x,Tr.y=n.normal.y>0?e.max.y:e.min.y,Tr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yh(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Wd(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Ht=class s extends mt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let b=p*u-a;for(let _=0;_<c;_++){let x=_*d-r;g.push(x,-b,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let _=b+c*p,x=b+c*(p+1),R=b+1+c*(p+1),T=b+1+c*p;f.push(_,x,T),f.push(x,R,T)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zd=`#ifdef USE_AOMAP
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
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
#endif`,ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rf=`#ifdef USE_IRIDESCENCE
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
#endif`,af=`#ifdef USE_BUMPMAP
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mf=`#define PI 3.141592653589793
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
} // validated`,gf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vf=`vec3 transformedNormal = objectNormal;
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
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,If=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lf=`#ifdef USE_GRADIENTMAP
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
}`,Uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Of=`uniform bool receiveShadow;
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
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gf=`PhysicalMaterial material;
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
#endif`,Wf=`struct PhysicalMaterial {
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
}`,jf=`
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tp=`#if defined( USE_POINTS_UV )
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
#endif`,ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`#ifdef USE_MORPHTARGETS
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
#endif`,lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pp=`#ifdef USE_NORMALMAP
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
#endif`,mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pp=`float getShadowMask() {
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`#include <common>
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
}`,Kp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qp=`#define DISTANCE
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
}`,em=`#define DISTANCE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`uniform float scale;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#define LAMBERT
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
}`,lm=`#define LAMBERT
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
}`,cm=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,um=`#define NORMAL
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
}`,dm=`#define NORMAL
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
}`,fm=`#define PHONG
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
}`,pm=`#define PHONG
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
}`,mm=`#define STANDARD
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
}`,gm=`#define STANDARD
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
}`,vm=`#define TOON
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
}`,xm=`#define TOON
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
}`,_m=`uniform float size;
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
}`,ym=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Mm=`uniform vec3 color;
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
}`,Sm=`uniform float rotation;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:jd,alphahash_pars_fragment:qd,alphamap_fragment:Xd,alphamap_pars_fragment:$d,alphatest_fragment:Yd,alphatest_pars_fragment:Jd,aomap_fragment:Zd,aomap_pars_fragment:Kd,batching_pars_vertex:Qd,batching_vertex:ef,begin_vertex:tf,beginnormal_vertex:nf,bsdfs:sf,iridescence_fragment:rf,bumpmap_pars_fragment:af,clipping_planes_fragment:of,clipping_planes_pars_fragment:lf,clipping_planes_pars_vertex:cf,clipping_planes_vertex:hf,color_fragment:uf,color_pars_fragment:df,color_pars_vertex:ff,color_vertex:pf,common:mf,cube_uv_reflection_fragment:gf,defaultnormal_vertex:vf,displacementmap_pars_vertex:xf,displacementmap_vertex:_f,emissivemap_fragment:yf,emissivemap_pars_fragment:bf,colorspace_fragment:Mf,colorspace_pars_fragment:Sf,envmap_fragment:wf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:Tf,envmap_pars_vertex:Af,envmap_physical_pars_fragment:Bf,envmap_vertex:Cf,fog_vertex:Rf,fog_pars_vertex:Pf,fog_fragment:If,fog_pars_fragment:Df,gradientmap_pars_fragment:Lf,lightmap_pars_fragment:Uf,lights_lambert_fragment:Nf,lights_lambert_pars_fragment:Ff,lights_pars_begin:Of,lights_toon_fragment:zf,lights_toon_pars_fragment:Hf,lights_phong_fragment:kf,lights_phong_pars_fragment:Vf,lights_physical_fragment:Gf,lights_physical_pars_fragment:Wf,lights_fragment_begin:jf,lights_fragment_maps:qf,lights_fragment_end:Xf,logdepthbuf_fragment:$f,logdepthbuf_pars_fragment:Yf,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:Zf,map_fragment:Kf,map_pars_fragment:Qf,map_particle_fragment:ep,map_particle_pars_fragment:tp,metalnessmap_fragment:ip,metalnessmap_pars_fragment:np,morphinstance_vertex:sp,morphcolor_vertex:rp,morphnormal_vertex:ap,morphtarget_pars_vertex:op,morphtarget_vertex:lp,normal_fragment_begin:cp,normal_fragment_maps:hp,normal_pars_fragment:up,normal_pars_vertex:dp,normal_vertex:fp,normalmap_pars_fragment:pp,clearcoat_normal_fragment_begin:mp,clearcoat_normal_fragment_maps:gp,clearcoat_pars_fragment:vp,iridescence_pars_fragment:xp,opaque_fragment:_p,packing:yp,premultiplied_alpha_fragment:bp,project_vertex:Mp,dithering_fragment:Sp,dithering_pars_fragment:wp,roughnessmap_fragment:Ep,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:Ap,shadowmap_pars_vertex:Cp,shadowmap_vertex:Rp,shadowmask_pars_fragment:Pp,skinbase_vertex:Ip,skinning_pars_vertex:Dp,skinning_vertex:Lp,skinnormal_vertex:Up,specularmap_fragment:Np,specularmap_pars_fragment:Fp,tonemapping_fragment:Op,tonemapping_pars_fragment:Bp,transmission_fragment:zp,transmission_pars_fragment:Hp,uv_pars_fragment:kp,uv_pars_vertex:Vp,uv_vertex:Gp,worldpos_vertex:Wp,background_vert:jp,background_frag:qp,backgroundCube_vert:Xp,backgroundCube_frag:$p,cube_vert:Yp,cube_frag:Jp,depth_vert:Zp,depth_frag:Kp,distanceRGBA_vert:Qp,distanceRGBA_frag:em,equirect_vert:tm,equirect_frag:im,linedashed_vert:nm,linedashed_frag:sm,meshbasic_vert:rm,meshbasic_frag:am,meshlambert_vert:om,meshlambert_frag:lm,meshmatcap_vert:cm,meshmatcap_frag:hm,meshnormal_vert:um,meshnormal_frag:dm,meshphong_vert:fm,meshphong_frag:pm,meshphysical_vert:mm,meshphysical_frag:gm,meshtoon_vert:vm,meshtoon_frag:xm,points_vert:_m,points_frag:ym,shadow_vert:bm,shadow_frag:Mm,sprite_vert:Sm,sprite_frag:wm},ie={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},ui={basic:{uniforms:Dt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Dt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ye(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Dt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Dt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Dt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new ye(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Dt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Dt([ie.points,ie.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Dt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Dt([ie.common,ie.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Dt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Dt([ie.sprite,ie.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Dt([ie.common,ie.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Dt([ie.lights,ie.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};ui.physical={uniforms:Dt([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Ar={r:0,b:0,g:0},mn=new vi,Em=new ke;function Tm(s,e,t,i,n,r,a){let o=new ye(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function v(b){let _=!1,x=g(b);x===null?p(o,l):x&&x.isColor&&(p(x,1),_=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,_){let x=g(_);x&&(x.isCubeTexture||x.mapping===fa)?(h===void 0&&(h=new Me(new zt(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:ds(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),mn.copy(_.backgroundRotation),mn.x*=-1,mn.y*=-1,mn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(mn.y*=-1,mn.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(mn)),h.material.toneMapped=Xe.getTransfer(x.colorSpace)!==et,(d!==x||u!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Me(new Ht(2,2),new Be({name:"BackgroundMaterial",uniforms:ds(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(x.colorSpace)!==et,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,_){b.getRGB(Ar,$h(s)),i.buffers.color.setClear(Ar.r,Ar.g,Ar.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:v,addToRenderList:m}}function Am(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(S,P,H,O,V){let Y=!1,W=d(O,H,P);r!==W&&(r=W,c(r.object)),Y=f(S,O,H,V),Y&&g(S,O,H,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,x(S,P,H,O),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function d(S,P,H){let O=H.wireframe===!0,V=i[S.id];V===void 0&&(V={},i[S.id]=V);let Y=V[P.id];Y===void 0&&(Y={},V[P.id]=Y);let W=Y[O];return W===void 0&&(W=u(l()),Y[O]=W),W}function u(S){let P=[],H=[],O=[];for(let V=0;V<t;V++)P[V]=0,H[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:O,object:S,attributes:{},index:null}}function f(S,P,H,O){let V=r.attributes,Y=P.attributes,W=0,Q=H.getAttributes();for(let G in Q)if(Q[G].location>=0){let he=V[G],be=Y[G];if(be===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(be=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(be=S.instanceColor)),he===void 0||he.attribute!==be||be&&he.data!==be.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function g(S,P,H,O){let V={},Y=P.attributes,W=0,Q=H.getAttributes();for(let G in Q)if(Q[G].location>=0){let he=Y[G];he===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(he=S.instanceColor));let be={};be.attribute=he,he&&he.data&&(be.data=he.data),V[G]=be,W++}r.attributes=V,r.attributesNum=W,r.index=O}function v(){let S=r.newAttributes;for(let P=0,H=S.length;P<H;P++)S[P]=0}function m(S){p(S,0)}function p(S,P){let H=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;H[S]=1,O[S]===0&&(s.enableVertexAttribArray(S),O[S]=1),V[S]!==P&&(s.vertexAttribDivisor(S,P),V[S]=P)}function b(){let S=r.newAttributes,P=r.enabledAttributes;for(let H=0,O=P.length;H<O;H++)P[H]!==S[H]&&(s.disableVertexAttribArray(H),P[H]=0)}function _(S,P,H,O,V,Y,W){W===!0?s.vertexAttribIPointer(S,P,H,V,Y):s.vertexAttribPointer(S,P,H,O,V,Y)}function x(S,P,H,O){v();let V=O.attributes,Y=H.getAttributes(),W=P.defaultAttributeValues;for(let Q in Y){let G=Y[Q];if(G.location>=0){let se=V[Q];if(se===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(se=S.instanceColor)),se!==void 0){let he=se.normalized,be=se.itemSize,ze=e.get(se);if(ze===void 0)continue;let nt=ze.buffer,q=ze.type,ee=ze.bytesPerElement,ve=q===s.INT||q===s.UNSIGNED_INT||se.gpuType===Gl;if(se.isInterleavedBufferAttribute){let re=se.data,Ae=re.stride,Ie=se.offset;if(re.isInstancedInterleavedBuffer){for(let He=0;He<G.locationSize;He++)p(G.location+He,re.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let He=0;He<G.locationSize;He++)m(G.location+He);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let He=0;He<G.locationSize;He++)_(G.location+He,be/G.locationSize,q,he,Ae*ee,(Ie+be/G.locationSize*He)*ee,ve)}else{if(se.isInstancedBufferAttribute){for(let re=0;re<G.locationSize;re++)p(G.location+re,se.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let re=0;re<G.locationSize;re++)m(G.location+re);s.bindBuffer(s.ARRAY_BUFFER,nt);for(let re=0;re<G.locationSize;re++)_(G.location+re,be/G.locationSize,q,he,be*ee,be/G.locationSize*re*ee,ve)}}else if(W!==void 0){let he=W[Q];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(G.location,he);break;case 3:s.vertexAttrib3fv(G.location,he);break;case 4:s.vertexAttrib4fv(G.location,he);break;default:s.vertexAttrib1fv(G.location,he)}}}}b()}function R(){I();for(let S in i){let P=i[S];for(let H in P){let O=P[H];for(let V in O)h(O[V].object),delete O[V];delete P[H]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let P=i[S.id];for(let H in P){let O=P[H];for(let V in O)h(O[V].object),delete O[V];delete P[H]}delete i[S.id]}function C(S){for(let P in i){let H=i[P];if(H[S.id]===void 0)continue;let O=H[S.id];for(let V in O)h(O[V].object),delete O[V];delete H[S.id]}}function I(){w(),a=!0,r!==n&&(r=n,c(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Cm(s,e,t){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,i,1)}function l(c,h,d,u){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];t.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Rm(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(C){return!(C!==ai&&i.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let I=C===Lt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Pi&&i.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==pi&&!I)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:R,maxSamples:T}}function Pm(s){let e=this,t=null,i=0,n=!1,r=!1,a=new Wt,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,_=b*4,x=p.clippingState||null;l.value=x,x=h(g,u,_,f);for(let R=0;R!==_;++R)x[R]=t[R];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=f;_!==v;++_,x+=4)a.copy(d[_]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Im(s){let e=new WeakMap;function t(a,o){return o===bo?a.mapping=ls:o===Mo&&(a.mapping=cs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===bo||o===Mo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new sl(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",n),t(c.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Vs=class extends Zr{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},is=4,Yc=[.125,.215,.35,.446,.526,.582],_n=20,eo=new Vs,Jc=new ye,to=null,io=0,no=0,so=!1,vn=(1+Math.sqrt(5))/2,Jn=1/vn,Zc=[new A(-vn,Jn,0),new A(vn,Jn,0),new A(-Jn,0,vn),new A(Jn,0,vn),new A(0,vn,-Jn),new A(0,vn,Jn),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],fs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){to=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),so=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(to,io,no),this._renderer.xr.enabled=so,e.scissorTest=!1,Cr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),to=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),so=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:Lt,format:ai,colorSpace:tn,depthBuffer:!1},n=Kc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kc(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dm(r)),this._blurMaterial=Lm(r,e,t)}return n}_compileMaterial(e){let t=new Me(this._lodPlanes[0],e);this._renderer.compile(t,eo)}_sceneToCubeUV(e,t,i,n){let o=new St(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Jc),h.toneMapping=Xi,h.autoClear=!1;let f=new Et({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),g=new Me(new zt,f),v=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Jc),v=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):b===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Cr(n,b*_,p>2?_:0,_,_),h.setRenderTarget(n),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===ls||e.mapping===cs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new Me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Cr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,eo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zc[(n-r-1)%Zc.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Me(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*_n-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):_n;m>_n&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_n}`);let p=[],b=0;for(let C=0;C<_n;++C){let I=C/v,w=Math.exp(-I*I/2);p.push(w),C===0?b+=w:C<m&&(b+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-i;let x=this._sizeLods[n],R=3*x*(n>_-is?n-_+is:0),T=4*(this._cubeSize-x);Cr(t,R,T,3*x,2*x),l.setRenderTarget(t),l.render(d,eo)}};function Dm(s){let e=[],t=[],i=[],n=s,r=s-is+1+Yc.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);t.push(o);let l=1/o;a>s-is?l=Yc[a-s+is-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*f),_=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){let C=T%3*2/3-1,I=T>2?0:-1,w=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];b.set(w,v*g*T),_.set(u,m*g*T);let S=[T,T,T,T,T,T];x.set(S,p*g*T)}let R=new mt;R.setAttribute("position",new wt(b,v)),R.setAttribute("uv",new wt(_,m)),R.setAttribute("faceIndex",new wt(x,p)),e.push(R),n>is&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Kc(s,e,t){let i=new xt(s,e,t);return i.texture.mapping=fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Cr(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function Lm(s,e,t){let i=new Float32Array(_n),n=new A(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:_n,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Qc(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function eh(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function Um(s){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===bo||l===Mo,h=l===ls||l===cs;if(c||h){let d=e.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new fs(s)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(t===null&&(t=new fs(s)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Nm(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Ds("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Fm(s,e,t,i){let n={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}u.removeEventListener("dispose",a),delete n[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],s.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],s.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,v=0;if(f!==null){let b=f.array;v=f.version;for(let _=0,x=b.length;_<x;_+=3){let R=b[_+0],T=b[_+1],C=b[_+2];u.push(R,T,T,C,C,R)}}else if(g!==void 0){let b=g.array;v=g.version;for(let _=0,x=b.length/3-1;_<x;_+=3){let R=_+0,T=_+1,C=_+2;u.push(R,T,T,C,C,R)}}else return;let m=new(qh(u)?Jr:Yr)(u,1);m.version=v;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Om(s,e,t){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*a),t.update(f,i,1)}function c(u,f,g){g!==0&&(s.drawElementsInstanced(i,f,r,u*a,g),t.update(f,i,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function d(u,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*v[b];t.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Bm(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function zm(s,e,t){let i=new WeakMap,n=new Je;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let w=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,R=1;x>e.maxTextureSize&&(R=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*R*4*d),C=new $r(T,x,R,d);C.type=pi,C.needsUpdate=!0;let I=_*4;for(let S=0;S<d;S++){let P=m[S],H=p[S],O=b[S],V=x*R*4*S;for(let Y=0;Y<P.count;Y++){let W=Y*I;f===!0&&(n.fromBufferAttribute(P,Y),T[V+W+0]=n.x,T[V+W+1]=n.y,T[V+W+2]=n.z,T[V+W+3]=0),g===!0&&(n.fromBufferAttribute(H,Y),T[V+W+4]=n.x,T[V+W+5]=n.y,T[V+W+6]=n.z,T[V+W+7]=0),v===!0&&(n.fromBufferAttribute(O,Y),T[V+W+8]=n.x,T[V+W+9]=n.y,T[V+W+10]=n.z,T[V+W+11]=O.itemSize===4?n.w:1)}}u={count:d,texture:C,size:new te(x,R)},i.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Hm(s,e,t,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=e.get(l,h);if(n.get(d)!==c&&(e.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function a(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Qr=class extends Ot{constructor(e,t,i,n,r,a,o,l,c,h=ss){if(h!==ss&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ss&&(i=Mn),i===void 0&&h===us&&(i=hs),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=l!==void 0?l:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jh=new Ot,th=new Qr(1,1),Zh=new $r,Kh=new il,Qh=new Kr,ih=[],nh=[],sh=new Float32Array(16),rh=new Float32Array(9),ah=new Float32Array(4);function ms(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=ih[n];if(r===void 0&&(r=new Float32Array(n),ih[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function _t(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function yt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function ma(s,e){let t=nh[e];t===void 0&&(t=new Int32Array(e),nh[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function km(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Vm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;s.uniform2fv(this.addr,e),yt(t,e)}}function Gm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;s.uniform3fv(this.addr,e),yt(t,e)}}function Wm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;s.uniform4fv(this.addr,e),yt(t,e)}}function jm(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,i))return;ah.set(i),s.uniformMatrix2fv(this.addr,!1,ah),yt(t,i)}}function qm(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,i))return;rh.set(i),s.uniformMatrix3fv(this.addr,!1,rh),yt(t,i)}}function Xm(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,i))return;sh.set(i),s.uniformMatrix4fv(this.addr,!1,sh),yt(t,i)}}function $m(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ym(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;s.uniform2iv(this.addr,e),yt(t,e)}}function Jm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;s.uniform3iv(this.addr,e),yt(t,e)}}function Zm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;s.uniform4iv(this.addr,e),yt(t,e)}}function Km(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Qm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;s.uniform2uiv(this.addr,e),yt(t,e)}}function eg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;s.uniform3uiv(this.addr,e),yt(t,e)}}function tg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;s.uniform4uiv(this.addr,e),yt(t,e)}}function ig(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(th.compareFunction=jh,r=th):r=Jh,t.setTexture2D(e||r,n)}function ng(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Kh,n)}function sg(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Qh,n)}function rg(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Zh,n)}function ag(s){switch(s){case 5126:return km;case 35664:return Vm;case 35665:return Gm;case 35666:return Wm;case 35674:return jm;case 35675:return qm;case 35676:return Xm;case 5124:case 35670:return $m;case 35667:case 35671:return Ym;case 35668:case 35672:return Jm;case 35669:case 35673:return Zm;case 5125:return Km;case 36294:return Qm;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function og(s,e){s.uniform1fv(this.addr,e)}function lg(s,e){let t=ms(e,this.size,2);s.uniform2fv(this.addr,t)}function cg(s,e){let t=ms(e,this.size,3);s.uniform3fv(this.addr,t)}function hg(s,e){let t=ms(e,this.size,4);s.uniform4fv(this.addr,t)}function ug(s,e){let t=ms(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function dg(s,e){let t=ms(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function fg(s,e){let t=ms(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function pg(s,e){s.uniform1iv(this.addr,e)}function mg(s,e){s.uniform2iv(this.addr,e)}function gg(s,e){s.uniform3iv(this.addr,e)}function vg(s,e){s.uniform4iv(this.addr,e)}function xg(s,e){s.uniform1uiv(this.addr,e)}function _g(s,e){s.uniform2uiv(this.addr,e)}function yg(s,e){s.uniform3uiv(this.addr,e)}function bg(s,e){s.uniform4uiv(this.addr,e)}function Mg(s,e,t){let i=this.cache,n=e.length,r=ma(t,n);_t(i,r)||(s.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Jh,r[a])}function Sg(s,e,t){let i=this.cache,n=e.length,r=ma(t,n);_t(i,r)||(s.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Kh,r[a])}function wg(s,e,t){let i=this.cache,n=e.length,r=ma(t,n);_t(i,r)||(s.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Qh,r[a])}function Eg(s,e,t){let i=this.cache,n=e.length,r=ma(t,n);_t(i,r)||(s.uniform1iv(this.addr,r),yt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Zh,r[a])}function Tg(s){switch(s){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return xg;case 36294:return _g;case 36295:return yg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Eg}}var rl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ag(t.type)}},al=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tg(t.type)}},ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},ro=/(\w+)(\])?(\[|\.)?/g;function oh(s,e){s.seq.push(e),s.map[e.id]=e}function Ag(s,e,t){let i=s.name,n=i.length;for(ro.lastIndex=0;;){let r=ro.exec(i),a=ro.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){oh(t,c===void 0?new rl(o,s,e):new al(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new ol(o),oh(t,d)),t=d}}}var as=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=e.getActiveUniform(t,n),a=e.getUniformLocation(t,r.name);Ag(r,a,this)}}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function lh(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var Cg=37297,Rg=0;function Pg(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ch=new Ne;function Ig(s){Xe._getMatrix(ch,Xe.workingColorSpace,s);let e=`mat3( ${ch.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(s)){case pa:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function hh(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),n=s.getShaderInfoLog(e).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+Pg(s.getShaderSource(e),a)}else return n}function Dg(s,e){let t=Ig(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lg(s,e){let t;switch(e){case sd:t="Linear";break;case rd:t="Reinhard";break;case ad:t="Cineon";break;case od:t="ACESFilmic";break;case cd:t="AgX";break;case hd:t="Neutral";break;case ld:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rr=new A;function Ug(){Xe.getLuminanceCoefficients(Rr);let s=Rr.x.toFixed(4),e=Rr.y.toFixed(4),t=Rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function Fg(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Og(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ls(s){return s!==""}function uh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(s){return s.replace(Bg,Hg)}var zg=new Map;function Hg(s,e){let t=Oe[e];if(t===void 0){let i=zg.get(e);if(i!==void 0)t=Oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ll(t)}var kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(s){return s.replace(kg,Vg)}function Vg(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function ph(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Dh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===zu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function Wg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ls:case cs:e="ENVMAP_TYPE_CUBE";break;case fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jg(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===cs&&(e="ENVMAP_MODE_REFRACTION"),e}function qg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Lh:e="ENVMAP_BLENDING_MULTIPLY";break;case id:e="ENVMAP_BLENDING_MIX";break;case nd:e="ENVMAP_BLENDING_ADD";break}return e}function Xg(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function $g(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Gg(t),c=Wg(t),h=jg(t),d=qg(t),u=Xg(t),f=Ng(t),g=Fg(r),v=n.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),p.length>0&&(p+=`
`)):(m=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),p=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Xi?Lg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Dg("linearToOutputTexel",t.outputColorSpace),Ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),a=ll(a),a=uh(a,t),a=dh(a,t),o=ll(o),o=uh(o,t),o=dh(o,t),a=fh(a),o=fh(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+m+a,x=b+p+o,R=lh(n,n.VERTEX_SHADER,_),T=lh(n,n.FRAGMENT_SHADER,x);n.attachShader(v,R),n.attachShader(v,T),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function C(P){if(s.debug.checkShaderErrors){let H=n.getProgramInfoLog(v).trim(),O=n.getShaderInfoLog(R).trim(),V=n.getShaderInfoLog(T).trim(),Y=!0,W=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,R,T);else{let Q=hh(n,R,"vertex"),G=hh(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+Q+`
`+G)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||V==="")&&(W=!1);W&&(P.diagnostics={runnable:Y,programLog:H,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:p}})}n.deleteShader(R),n.deleteShader(T),I=new as(n,v),w=Og(n,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(v,Cg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}var Yg=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new hl(e),t.set(e,i)),i}},hl=class{constructor(e){this.id=Yg++,this.code=e,this.usedTimes=0}};function Jg(s,e,t,i,n,r,a){let o=new Hs,l=new cl,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures,f=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,P,H,O){let V=H.fog,Y=O.geometry,W=w.isMeshStandardMaterial?H.environment:null,Q=(w.isMeshStandardMaterial?t:e).get(w.envMap||W),G=Q&&Q.mapping===fa?Q.image.height:null,se=g[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let he=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,be=he!==void 0?he.length:0,ze=0;Y.morphAttributes.position!==void 0&&(ze=1),Y.morphAttributes.normal!==void 0&&(ze=2),Y.morphAttributes.color!==void 0&&(ze=3);let nt,q,ee,ve;if(se){let Qe=ui[se];nt=Qe.vertexShader,q=Qe.fragmentShader}else nt=w.vertexShader,q=w.fragmentShader,l.update(w),ee=l.getVertexShaderID(w),ve=l.getFragmentShaderID(w);let re=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),Ie=O.isInstancedMesh===!0,He=O.isBatchedMesh===!0,ut=!!w.map,je=!!w.matcap,pt=!!Q,N=!!w.aoMap,Xt=!!w.lightMap,Ve=!!w.bumpMap,Ge=!!w.normalMap,we=!!w.displacementMap,ot=!!w.emissiveMap,Se=!!w.metalnessMap,E=!!w.roughnessMap,y=w.anisotropy>0,F=w.clearcoat>0,X=w.dispersion>0,J=w.iridescence>0,j=w.sheen>0,xe=w.transmission>0,ae=y&&!!w.anisotropyMap,ue=F&&!!w.clearcoatMap,qe=F&&!!w.clearcoatNormalMap,Z=F&&!!w.clearcoatRoughnessMap,de=J&&!!w.iridescenceMap,Te=J&&!!w.iridescenceThicknessMap,Re=j&&!!w.sheenColorMap,fe=j&&!!w.sheenRoughnessMap,We=!!w.specularMap,Fe=!!w.specularColorMap,rt=!!w.specularIntensityMap,D=xe&&!!w.transmissionMap,ne=xe&&!!w.thicknessMap,k=!!w.gradientMap,$=!!w.alphaMap,ce=w.alphaTest>0,oe=!!w.alphaHash,Le=!!w.extensions,dt=Xi;w.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(dt=s.toneMapping);let At={shaderID:se,shaderType:w.type,shaderName:w.name,vertexShader:nt,fragmentShader:q,defines:w.defines,customVertexShaderID:ee,customFragmentShaderID:ve,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:He,batchingColor:He&&O._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&O.instanceColor!==null,instancingMorph:Ie&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:tn,alphaToCoverage:!!w.alphaToCoverage,map:ut,matcap:je,envMap:pt,envMapMode:pt&&Q.mapping,envMapCubeUVHeight:G,aoMap:N,lightMap:Xt,bumpMap:Ve,normalMap:Ge,displacementMap:u&&we,emissiveMap:ot,normalMapObjectSpace:Ge&&w.normalMapType===pd,normalMapTangentSpace:Ge&&w.normalMapType===Wh,metalnessMap:Se,roughnessMap:E,anisotropy:y,anisotropyMap:ae,clearcoat:F,clearcoatMap:ue,clearcoatNormalMap:qe,clearcoatRoughnessMap:Z,dispersion:X,iridescence:J,iridescenceMap:de,iridescenceThicknessMap:Te,sheen:j,sheenColorMap:Re,sheenRoughnessMap:fe,specularMap:We,specularColorMap:Fe,specularIntensityMap:rt,transmission:xe,transmissionMap:D,thicknessMap:ne,gradientMap:k,opaque:w.transparent===!1&&w.blending===ns&&w.alphaToCoverage===!1,alphaMap:$,alphaTest:ce,alphaHash:oe,combine:w.combine,mapUv:ut&&v(w.map.channel),aoMapUv:N&&v(w.aoMap.channel),lightMapUv:Xt&&v(w.lightMap.channel),bumpMapUv:Ve&&v(w.bumpMap.channel),normalMapUv:Ge&&v(w.normalMap.channel),displacementMapUv:we&&v(w.displacementMap.channel),emissiveMapUv:ot&&v(w.emissiveMap.channel),metalnessMapUv:Se&&v(w.metalnessMap.channel),roughnessMapUv:E&&v(w.roughnessMap.channel),anisotropyMapUv:ae&&v(w.anisotropyMap.channel),clearcoatMapUv:ue&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:qe&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:fe&&v(w.sheenRoughnessMap.channel),specularMapUv:We&&v(w.specularMap.channel),specularColorMapUv:Fe&&v(w.specularColorMap.channel),specularIntensityMapUv:rt&&v(w.specularIntensityMap.channel),transmissionMapUv:D&&v(w.transmissionMap.channel),thicknessMapUv:ne&&v(w.thicknessMap.channel),alphaMapUv:$&&v(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ge||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(ut||$),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ae,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:ze,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:dt,decodeVideoTexture:ut&&w.map.isVideoTexture===!0&&Xe.getTransfer(w.map.colorSpace)===et,decodeVideoTextureEmissive:ot&&w.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(w.emissiveMap.colorSpace)===et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ai,flipSided:w.side===Ft,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Le&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&w.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)S.push(P),S.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(b(S,w),_(S,w),S.push(s.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function b(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function _(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let S=g[w.type],P;if(S){let H=ui[S];P=nn.clone(H.uniforms)}else P=w.uniforms;return P}function R(w,S){let P;for(let H=0,O=h.length;H<O;H++){let V=h[H];if(V.cacheKey===S){P=V,++P.usedTimes;break}}return P===void 0&&(P=new $g(s,S,w,r),h.push(P)),P}function T(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:I}}function Zg(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function Kg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function mh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function gh(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(d,u,f,g,v,m){let p=s[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},s[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),e++,p}function o(d,u,f,g,v,m){let p=a(d,u,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):t.push(p)}function l(d,u,f,g,v,m){let p=a(d,u,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||Kg),i.length>1&&i.sort(u||mh),n.length>1&&n.sort(u||mh)}function h(){for(let d=e,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:h,sort:c}}function Qg(){let s=new WeakMap;function e(i,n){let r=s.get(i),a;return r===void 0?(a=new gh,s.set(i,[a])):n>=r.length?(a=new gh,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function e0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new ye};break;case"SpotLight":t={position:new A,direction:new A,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new A,halfWidth:new A,halfHeight:new A};break}return s[e.id]=t,t}}}function t0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var i0=0;function n0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function s0(s){let e=new e0,t=t0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let n=new A,r=new ke,a=new ke;function o(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,b=0,_=0,x=0,R=0,T=0,C=0;c.sort(n0);for(let w=0,S=c.length;w<S;w++){let P=c[w],H=P.color,O=P.intensity,V=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=H.r*O,d+=H.g*O,u+=H.b*O;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],O);C++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,G=t.get(P);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=P.shadow.matrix,b++}i.directional[f]=W,f++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(H).multiplyScalar(O),W.distance=V,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[v]=W;let Q=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,Q.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[v]=Q.matrix,P.castShadow){let G=t.get(P);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=Y,x++}v++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(H).multiplyScalar(O),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=W,m++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let Q=P.shadow,G=t.get(P);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=P.shadow.matrix,_++}i.point[g]=W,g++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(O),W.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[p]=W,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_FLOAT_1,i.rectAreaLTC2=ie.LTC_FLOAT_2):(i.rectAreaLTC1=ie.LTC_HALF_1,i.rectAreaLTC2=ie.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==_||I.numSpotShadows!==x||I.numSpotMaps!==R||I.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=_,I.numSpotShadows=x,I.numSpotMaps=R,I.numLightProbes=C,i.version=i0++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let _=c[p];if(_.isDirectionalLight){let x=i.directional[d];x.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),d++}else if(_.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let x=i.point[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function vh(s){let e=new s0(s),t=[],i=[];function n(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function r0(s){let e=new WeakMap;function t(n,r=0){let a=e.get(n),o;return a===void 0?(o=new vh(s),e.set(n,[o])):r>=a.length?(o=new vh(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ul=class extends Di{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends Di{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},a0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o0=`uniform sampler2D shadow_pass;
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
}`;function l0(s,e,t){let i=new ks,n=new te,r=new te,a=new Je,o=new ul({depthPacking:fd}),l=new dl,c={},h=t.maxTextureSize,d={[Yi]:Ft,[Ft]:Yi,[Ai]:Ai},u=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:a0,fragmentShader:o0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new mt;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Me(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dh;let p=this.type;this.render=function(T,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=s.getRenderTarget(),S=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),H=s.state;H.setBlending(mi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=p!==Ti&&this.type===Ti,V=p===Ti&&this.type!==Ti;for(let Y=0,W=T.length;Y<W;Y++){let Q=T[Y],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let se=G.getFrameExtents();if(n.multiply(se),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/se.x),n.x=r.x*se.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/se.y),n.y=r.y*se.y,G.mapSize.y=r.y)),G.map===null||O===!0||V===!0){let be=this.type!==Ti?{minFilter:jt,magFilter:jt}:{};G.map!==null&&G.map.dispose(),G.map=new xt(n.x,n.y,be),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let he=G.getViewportCount();for(let be=0;be<he;be++){let ze=G.getViewport(be);a.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),H.viewport(a),G.updateMatrices(Q,be),i=G.getFrustum(),x(C,I,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Ti&&b(G,I),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,S,P)};function b(T,C){let I=e.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new xt(n.x,n.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(C,null,I,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(C,null,I,f,v,null)}function _(T,C,I,w){let S=null,P=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)S=P;else if(S=I.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let H=S.uuid,O=C.uuid,V=c[H];V===void 0&&(V={},c[H]=V);let Y=V[O];Y===void 0&&(Y=S.clone(),V[O]=Y,C.addEventListener("dispose",R)),S=Y}if(S.visible=C.visible,S.wireframe=C.wireframe,w===Ti?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:d[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=s.properties.get(S);H.light=I}return S}function x(T,C,I,w,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Ti)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let O=e.update(T),V=T.material;if(Array.isArray(V)){let Y=O.groups;for(let W=0,Q=Y.length;W<Q;W++){let G=Y[W],se=V[G.materialIndex];if(se&&se.visible){let he=_(T,se,w,S);T.onBeforeShadow(s,T,C,I,O,he,G),s.renderBufferDirect(I,null,O,he,T,G),T.onAfterShadow(s,T,C,I,O,he,G)}}}else if(V.visible){let Y=_(T,V,w,S);T.onBeforeShadow(s,T,C,I,O,Y,null),s.renderBufferDirect(I,null,O,Y,T,null),T.onAfterShadow(s,T,C,I,O,Y,null)}}let H=T.children;for(let O=0,V=H.length;O<V;O++)x(H[O],C,I,w,S)}function R(T){T.target.removeEventListener("dispose",R);for(let I in c){let w=c[I],S=T.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var c0={[po]:mo,[go]:_o,[vo]:yo,[os]:xo,[mo]:po,[_o]:go,[yo]:vo,[xo]:os};function h0(s,e){function t(){let D=!1,ne=new Je,k=null,$=new Je(0,0,0,0);return{setMask:function(ce){k!==ce&&!D&&(s.colorMask(ce,ce,ce,ce),k=ce)},setLocked:function(ce){D=ce},setClear:function(ce,oe,Le,dt,At){At===!0&&(ce*=dt,oe*=dt,Le*=dt),ne.set(ce,oe,Le,dt),$.equals(ne)===!1&&(s.clearColor(ce,oe,Le,dt),$.copy(ne))},reset:function(){D=!1,k=null,$.set(-1,0,0,0)}}}function i(){let D=!1,ne=!1,k=null,$=null,ce=null;return{setReversed:function(oe){if(ne!==oe){let Le=e.get("EXT_clip_control");ne?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);let dt=ce;ce=null,this.setClear(dt)}ne=oe},getReversed:function(){return ne},setTest:function(oe){oe?re(s.DEPTH_TEST):Ae(s.DEPTH_TEST)},setMask:function(oe){k!==oe&&!D&&(s.depthMask(oe),k=oe)},setFunc:function(oe){if(ne&&(oe=c0[oe]),$!==oe){switch(oe){case po:s.depthFunc(s.NEVER);break;case mo:s.depthFunc(s.ALWAYS);break;case go:s.depthFunc(s.LESS);break;case os:s.depthFunc(s.LEQUAL);break;case vo:s.depthFunc(s.EQUAL);break;case xo:s.depthFunc(s.GEQUAL);break;case _o:s.depthFunc(s.GREATER);break;case yo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}$=oe}},setLocked:function(oe){D=oe},setClear:function(oe){ce!==oe&&(ne&&(oe=1-oe),s.clearDepth(oe),ce=oe)},reset:function(){D=!1,k=null,$=null,ce=null,ne=!1}}}function n(){let D=!1,ne=null,k=null,$=null,ce=null,oe=null,Le=null,dt=null,At=null;return{setTest:function(Qe){D||(Qe?re(s.STENCIL_TEST):Ae(s.STENCIL_TEST))},setMask:function(Qe){ne!==Qe&&!D&&(s.stencilMask(Qe),ne=Qe)},setFunc:function(Qe,ti,_i){(k!==Qe||$!==ti||ce!==_i)&&(s.stencilFunc(Qe,ti,_i),k=Qe,$=ti,ce=_i)},setOp:function(Qe,ti,_i){(oe!==Qe||Le!==ti||dt!==_i)&&(s.stencilOp(Qe,ti,_i),oe=Qe,Le=ti,dt=_i)},setLocked:function(Qe){D=Qe},setClear:function(Qe){At!==Qe&&(s.clearStencil(Qe),At=Qe)},reset:function(){D=!1,ne=null,k=null,$=null,ce=null,oe=null,Le=null,dt=null,At=null}}}let r=new t,a=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,_=null,x=null,R=null,T=null,C=new ye(0,0,0),I=0,w=!1,S=null,P=null,H=null,O=null,V=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=Q>=2);let se=null,he={},be=s.getParameter(s.SCISSOR_BOX),ze=s.getParameter(s.VIEWPORT),nt=new Je().fromArray(be),q=new Je().fromArray(ze);function ee(D,ne,k,$){let ce=new Uint8Array(4),oe=s.createTexture();s.bindTexture(D,oe),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<k;Le++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ne,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,ce):s.texImage2D(ne+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ce);return oe}let ve={};ve[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(s.DEPTH_TEST),a.setFunc(os),Ve(!1),Ge(bc),re(s.CULL_FACE),N(mi);function re(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Ae(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ie(D,ne){return d[D]!==ne?(s.bindFramebuffer(D,ne),d[D]=ne,D===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ne),D===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ne),!0):!1}function He(D,ne){let k=f,$=!1;if(D){k=u.get(ne),k===void 0&&(k=[],u.set(ne,k));let ce=D.textures;if(k.length!==ce.length||k[0]!==s.COLOR_ATTACHMENT0){for(let oe=0,Le=ce.length;oe<Le;oe++)k[oe]=s.COLOR_ATTACHMENT0+oe;k.length=ce.length,$=!0}}else k[0]!==s.BACK&&(k[0]=s.BACK,$=!0);$&&s.drawBuffers(k)}function ut(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let je={[xn]:s.FUNC_ADD,[Hu]:s.FUNC_SUBTRACT,[ku]:s.FUNC_REVERSE_SUBTRACT};je[Vu]=s.MIN,je[Gu]=s.MAX;let pt={[Wu]:s.ZERO,[Vl]:s.ONE,[ju]:s.SRC_COLOR,[fo]:s.SRC_ALPHA,[Zu]:s.SRC_ALPHA_SATURATE,[Yu]:s.DST_COLOR,[Xu]:s.DST_ALPHA,[qu]:s.ONE_MINUS_SRC_COLOR,[Os]:s.ONE_MINUS_SRC_ALPHA,[Ju]:s.ONE_MINUS_DST_COLOR,[$u]:s.ONE_MINUS_DST_ALPHA,[Ku]:s.CONSTANT_COLOR,[Qu]:s.ONE_MINUS_CONSTANT_COLOR,[ed]:s.CONSTANT_ALPHA,[td]:s.ONE_MINUS_CONSTANT_ALPHA};function N(D,ne,k,$,ce,oe,Le,dt,At,Qe){if(D===mi){v===!0&&(Ae(s.BLEND),v=!1);return}if(v===!1&&(re(s.BLEND),v=!0),D!==kl){if(D!==m||Qe!==w){if((p!==xn||x!==xn)&&(s.blendEquation(s.FUNC_ADD),p=xn,x=xn),Qe)switch(D){case ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gr:s.blendFunc(s.ONE,s.ONE);break;case Mc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Mc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,_=null,R=null,T=null,C.set(0,0,0),I=0,m=D,w=Qe}return}ce=ce||ne,oe=oe||k,Le=Le||$,(ne!==p||ce!==x)&&(s.blendEquationSeparate(je[ne],je[ce]),p=ne,x=ce),(k!==b||$!==_||oe!==R||Le!==T)&&(s.blendFuncSeparate(pt[k],pt[$],pt[oe],pt[Le]),b=k,_=$,R=oe,T=Le),(dt.equals(C)===!1||At!==I)&&(s.blendColor(dt.r,dt.g,dt.b,At),C.copy(dt),I=At),m=D,w=!1}function Xt(D,ne){D.side===Ai?Ae(s.CULL_FACE):re(s.CULL_FACE);let k=D.side===Ft;ne&&(k=!k),Ve(k),D.blending===ns&&D.transparent===!1?N(mi):N(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let $=D.stencilWrite;o.setTest($),$&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ot(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):Ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(D){S!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),S=D)}function Ge(D){D!==Ou?(re(s.CULL_FACE),D!==P&&(D===bc?s.cullFace(s.BACK):D===Bu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ae(s.CULL_FACE),P=D}function we(D){D!==H&&(W&&s.lineWidth(D),H=D)}function ot(D,ne,k){D?(re(s.POLYGON_OFFSET_FILL),(O!==ne||V!==k)&&(s.polygonOffset(ne,k),O=ne,V=k)):Ae(s.POLYGON_OFFSET_FILL)}function Se(D){D?re(s.SCISSOR_TEST):Ae(s.SCISSOR_TEST)}function E(D){D===void 0&&(D=s.TEXTURE0+Y-1),se!==D&&(s.activeTexture(D),se=D)}function y(D,ne,k){k===void 0&&(se===null?k=s.TEXTURE0+Y-1:k=se);let $=he[k];$===void 0&&($={type:void 0,texture:void 0},he[k]=$),($.type!==D||$.texture!==ne)&&(se!==k&&(s.activeTexture(k),se=k),s.bindTexture(D,ne||ve[D]),$.type=D,$.texture=ne)}function F(){let D=he[se];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function X(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qe(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(D){nt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),nt.copy(D))}function fe(D){q.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function We(D,ne){let k=c.get(ne);k===void 0&&(k=new WeakMap,c.set(ne,k));let $=k.get(D);$===void 0&&($=s.getUniformBlockIndex(ne,D.name),k.set(D,$))}function Fe(D,ne){let $=c.get(ne).get(D);l.get(ne)!==$&&(s.uniformBlockBinding(ne,$,D.__bindingPointIndex),l.set(ne,$))}function rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},se=null,he={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,_=null,x=null,R=null,T=null,C=new ye(0,0,0),I=0,w=!1,S=null,P=null,H=null,O=null,V=null,nt.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:Ae,bindFramebuffer:Ie,drawBuffers:He,useProgram:ut,setBlending:N,setMaterial:Xt,setFlipSided:Ve,setCullFace:Ge,setLineWidth:we,setPolygonOffset:ot,setScissorTest:Se,activeTexture:E,bindTexture:y,unbindTexture:F,compressedTexImage2D:X,compressedTexImage3D:J,texImage2D:de,texImage3D:Te,updateUBOMapping:We,uniformBlockBinding:Fe,texStorage2D:qe,texStorage3D:Z,texSubImage2D:j,texSubImage3D:xe,compressedTexSubImage2D:ae,compressedTexSubImage3D:ue,scissor:Re,viewport:fe,reset:rt}}function xh(s,e,t,i){let n=u0(i);switch(t){case Bh:return s*e;case Hh:return s*e;case kh:return s*e*2;case ql:return s*e/n.components*n.byteLength;case Xl:return s*e/n.components*n.byteLength;case Vh:return s*e*2/n.components*n.byteLength;case $l:return s*e*2/n.components*n.byteLength;case zh:return s*e*3/n.components*n.byteLength;case ai:return s*e*4/n.components*n.byteLength;case Yl:return s*e*4/n.components*n.byteLength;case Br:case zr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hr:case kr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case To:case Co:return Math.max(s,16)*Math.max(e,8)/4;case Eo:case Ao:return Math.max(s,8)*Math.max(e,8)/2;case Ro:case Po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Io:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case No:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ko:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Go:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case jo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Vr:case qo:case Xo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Gh:case $o:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Yo:case Jo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function u0(s){switch(s){case Pi:case Nh:return{byteLength:1,components:1};case Bs:case Fh:case Lt:return{byteLength:2,components:1};case Wl:case jl:return{byteLength:2,components:4};case Mn:case Gl:case pi:return{byteLength:4,components:1};case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function d0(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return f?new OffscreenCanvas(E,y):qr("canvas")}function v(E,y,F){let X=1,J=Se(E);if((J.width>F||J.height>F)&&(X=F/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let j=Math.floor(X*J.width),xe=Math.floor(X*J.height);d===void 0&&(d=g(j,xe));let ae=y?g(j,xe):d;return ae.width=j,ae.height=xe,ae.getContext("2d").drawImage(E,0,0,j,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+j+"x"+xe+")."),ae}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(E,y,F,X,J=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j=y;if(y===s.RED&&(F===s.FLOAT&&(j=s.R32F),F===s.HALF_FLOAT&&(j=s.R16F),F===s.UNSIGNED_BYTE&&(j=s.R8)),y===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(j=s.R8UI),F===s.UNSIGNED_SHORT&&(j=s.R16UI),F===s.UNSIGNED_INT&&(j=s.R32UI),F===s.BYTE&&(j=s.R8I),F===s.SHORT&&(j=s.R16I),F===s.INT&&(j=s.R32I)),y===s.RG&&(F===s.FLOAT&&(j=s.RG32F),F===s.HALF_FLOAT&&(j=s.RG16F),F===s.UNSIGNED_BYTE&&(j=s.RG8)),y===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(j=s.RG8UI),F===s.UNSIGNED_SHORT&&(j=s.RG16UI),F===s.UNSIGNED_INT&&(j=s.RG32UI),F===s.BYTE&&(j=s.RG8I),F===s.SHORT&&(j=s.RG16I),F===s.INT&&(j=s.RG32I)),y===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(j=s.RGB8UI),F===s.UNSIGNED_SHORT&&(j=s.RGB16UI),F===s.UNSIGNED_INT&&(j=s.RGB32UI),F===s.BYTE&&(j=s.RGB8I),F===s.SHORT&&(j=s.RGB16I),F===s.INT&&(j=s.RGB32I)),y===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),F===s.UNSIGNED_INT&&(j=s.RGBA32UI),F===s.BYTE&&(j=s.RGBA8I),F===s.SHORT&&(j=s.RGBA16I),F===s.INT&&(j=s.RGBA32I)),y===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),y===s.RGBA){let xe=J?pa:Xe.getTransfer(X);F===s.FLOAT&&(j=s.RGBA32F),F===s.HALF_FLOAT&&(j=s.RGBA16F),F===s.UNSIGNED_BYTE&&(j=xe===et?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(E,y){let F;return E?y===null||y===Mn||y===hs?F=s.DEPTH24_STENCIL8:y===pi?F=s.DEPTH32F_STENCIL8:y===Bs&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Mn||y===hs?F=s.DEPTH_COMPONENT24:y===pi?F=s.DEPTH_COMPONENT32F:y===Bs&&(F=s.DEPTH_COMPONENT16),F}function R(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==jt&&E.minFilter!==fi?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function T(E){let y=E.target;y.removeEventListener("dispose",T),I(y),y.isVideoTexture&&h.delete(y)}function C(E){let y=E.target;y.removeEventListener("dispose",C),S(y)}function I(E){let y=i.get(E);if(y.__webglInit===void 0)return;let F=E.source,X=u.get(F);if(X){let J=X[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(E),Object.keys(X).length===0&&u.delete(F)}i.remove(E)}function w(E){let y=i.get(E);s.deleteTexture(y.__webglTexture);let F=E.source,X=u.get(F);delete X[y.__cacheKey],a.memory.textures--}function S(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(y.__webglFramebuffer[X]))for(let J=0;J<y.__webglFramebuffer[X].length;J++)s.deleteFramebuffer(y.__webglFramebuffer[X][J]);else s.deleteFramebuffer(y.__webglFramebuffer[X]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[X])}else{if(Array.isArray(y.__webglFramebuffer))for(let X=0;X<y.__webglFramebuffer.length;X++)s.deleteFramebuffer(y.__webglFramebuffer[X]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let X=0;X<y.__webglColorRenderbuffer.length;X++)y.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[X]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let F=E.textures;for(let X=0,J=F.length;X<J;X++){let j=i.get(F[X]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(F[X])}i.remove(E)}let P=0;function H(){P=0}function O(){let E=P;return E>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+n.maxTextures),P+=1,E}function V(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function Y(E,y){let F=i.get(E);if(E.isVideoTexture&&we(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){let X=E.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,E,y);return}}t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+y)}function W(E,y){let F=i.get(E);if(E.version>0&&F.__version!==E.version){q(F,E,y);return}t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+y)}function Q(E,y){let F=i.get(E);if(E.version>0&&F.__version!==E.version){q(F,E,y);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+y)}function G(E,y){let F=i.get(E);if(E.version>0&&F.__version!==E.version){ee(F,E,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+y)}let se={[So]:s.REPEAT,[yn]:s.CLAMP_TO_EDGE,[wo]:s.MIRRORED_REPEAT},he={[jt]:s.NEAREST,[ud]:s.NEAREST_MIPMAP_NEAREST,[cr]:s.NEAREST_MIPMAP_LINEAR,[fi]:s.LINEAR,[Pa]:s.LINEAR_MIPMAP_NEAREST,[bn]:s.LINEAR_MIPMAP_LINEAR},be={[md]:s.NEVER,[bd]:s.ALWAYS,[gd]:s.LESS,[jh]:s.LEQUAL,[vd]:s.EQUAL,[yd]:s.GEQUAL,[xd]:s.GREATER,[_d]:s.NOTEQUAL};function ze(E,y){if(y.type===pi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===fi||y.magFilter===Pa||y.magFilter===cr||y.magFilter===bn||y.minFilter===fi||y.minFilter===Pa||y.minFilter===cr||y.minFilter===bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,se[y.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,se[y.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,se[y.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,he[y.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,he[y.minFilter]),y.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,be[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===jt||y.minFilter!==cr&&y.minFilter!==bn||y.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function nt(E,y){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",T));let X=y.source,J=u.get(X);J===void 0&&(J={},u.set(X,J));let j=V(y);if(j!==E.__cacheKey){J[j]===void 0&&(J[j]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),J[j].usedTimes++;let xe=J[E.__cacheKey];xe!==void 0&&(J[E.__cacheKey].usedTimes--,xe.usedTimes===0&&w(y)),E.__cacheKey=j,E.__webglTexture=J[j].texture}return F}function q(E,y,F){let X=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(X=s.TEXTURE_3D);let J=nt(E,y),j=y.source;t.bindTexture(X,E.__webglTexture,s.TEXTURE0+F);let xe=i.get(j);if(j.version!==xe.__version||J===!0){t.activeTexture(s.TEXTURE0+F);let ae=Xe.getPrimaries(Xe.workingColorSpace),ue=y.colorSpace===ji?null:Xe.getPrimaries(y.colorSpace),qe=y.colorSpace===ji||ae===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let Z=v(y.image,!1,n.maxTextureSize);Z=ot(y,Z);let de=r.convert(y.format,y.colorSpace),Te=r.convert(y.type),Re=_(y.internalFormat,de,Te,y.colorSpace,y.isVideoTexture);ze(X,y);let fe,We=y.mipmaps,Fe=y.isVideoTexture!==!0,rt=xe.__version===void 0||J===!0,D=j.dataReady,ne=R(y,Z);if(y.isDepthTexture)Re=x(y.format===us,y.type),rt&&(Fe?t.texStorage2D(s.TEXTURE_2D,1,Re,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,Re,Z.width,Z.height,0,de,Te,null));else if(y.isDataTexture)if(We.length>0){Fe&&rt&&t.texStorage2D(s.TEXTURE_2D,ne,Re,We[0].width,We[0].height);for(let k=0,$=We.length;k<$;k++)fe=We[k],Fe?D&&t.texSubImage2D(s.TEXTURE_2D,k,0,0,fe.width,fe.height,de,Te,fe.data):t.texImage2D(s.TEXTURE_2D,k,Re,fe.width,fe.height,0,de,Te,fe.data);y.generateMipmaps=!1}else Fe?(rt&&t.texStorage2D(s.TEXTURE_2D,ne,Re,Z.width,Z.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Z.width,Z.height,de,Te,Z.data)):t.texImage2D(s.TEXTURE_2D,0,Re,Z.width,Z.height,0,de,Te,Z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Fe&&rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ne,Re,We[0].width,We[0].height,Z.depth);for(let k=0,$=We.length;k<$;k++)if(fe=We[k],y.format!==ai)if(de!==null)if(Fe){if(D)if(y.layerUpdates.size>0){let ce=xh(fe.width,fe.height,y.format,y.type);for(let oe of y.layerUpdates){let Le=fe.data.subarray(oe*ce/fe.data.BYTES_PER_ELEMENT,(oe+1)*ce/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,k,0,0,oe,fe.width,fe.height,1,de,Le)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,k,0,0,0,fe.width,fe.height,Z.depth,de,fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,k,Re,fe.width,fe.height,Z.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,k,0,0,0,fe.width,fe.height,Z.depth,de,Te,fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,k,Re,fe.width,fe.height,Z.depth,0,de,Te,fe.data)}else{Fe&&rt&&t.texStorage2D(s.TEXTURE_2D,ne,Re,We[0].width,We[0].height);for(let k=0,$=We.length;k<$;k++)fe=We[k],y.format!==ai?de!==null?Fe?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,k,0,0,fe.width,fe.height,de,fe.data):t.compressedTexImage2D(s.TEXTURE_2D,k,Re,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?D&&t.texSubImage2D(s.TEXTURE_2D,k,0,0,fe.width,fe.height,de,Te,fe.data):t.texImage2D(s.TEXTURE_2D,k,Re,fe.width,fe.height,0,de,Te,fe.data)}else if(y.isDataArrayTexture)if(Fe){if(rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ne,Re,Z.width,Z.height,Z.depth),D)if(y.layerUpdates.size>0){let k=xh(Z.width,Z.height,y.format,y.type);for(let $ of y.layerUpdates){let ce=Z.data.subarray($*k/Z.data.BYTES_PER_ELEMENT,($+1)*k/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,Z.width,Z.height,1,de,Te,ce)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,de,Te,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Re,Z.width,Z.height,Z.depth,0,de,Te,Z.data);else if(y.isData3DTexture)Fe?(rt&&t.texStorage3D(s.TEXTURE_3D,ne,Re,Z.width,Z.height,Z.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,de,Te,Z.data)):t.texImage3D(s.TEXTURE_3D,0,Re,Z.width,Z.height,Z.depth,0,de,Te,Z.data);else if(y.isFramebufferTexture){if(rt)if(Fe)t.texStorage2D(s.TEXTURE_2D,ne,Re,Z.width,Z.height);else{let k=Z.width,$=Z.height;for(let ce=0;ce<ne;ce++)t.texImage2D(s.TEXTURE_2D,ce,Re,k,$,0,de,Te,null),k>>=1,$>>=1}}else if(We.length>0){if(Fe&&rt){let k=Se(We[0]);t.texStorage2D(s.TEXTURE_2D,ne,Re,k.width,k.height)}for(let k=0,$=We.length;k<$;k++)fe=We[k],Fe?D&&t.texSubImage2D(s.TEXTURE_2D,k,0,0,de,Te,fe):t.texImage2D(s.TEXTURE_2D,k,Re,de,Te,fe);y.generateMipmaps=!1}else if(Fe){if(rt){let k=Se(Z);t.texStorage2D(s.TEXTURE_2D,ne,Re,k.width,k.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,de,Te,Z)}else t.texImage2D(s.TEXTURE_2D,0,Re,de,Te,Z);m(y)&&p(X),xe.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ee(E,y,F){if(y.image.length!==6)return;let X=nt(E,y),J=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+F);let j=i.get(J);if(J.version!==j.__version||X===!0){t.activeTexture(s.TEXTURE0+F);let xe=Xe.getPrimaries(Xe.workingColorSpace),ae=y.colorSpace===ji?null:Xe.getPrimaries(y.colorSpace),ue=y.colorSpace===ji||xe===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let qe=y.isCompressedTexture||y.image[0].isCompressedTexture,Z=y.image[0]&&y.image[0].isDataTexture,de=[];for(let $=0;$<6;$++)!qe&&!Z?de[$]=v(y.image[$],!0,n.maxCubemapSize):de[$]=Z?y.image[$].image:y.image[$],de[$]=ot(y,de[$]);let Te=de[0],Re=r.convert(y.format,y.colorSpace),fe=r.convert(y.type),We=_(y.internalFormat,Re,fe,y.colorSpace),Fe=y.isVideoTexture!==!0,rt=j.__version===void 0||X===!0,D=J.dataReady,ne=R(y,Te);ze(s.TEXTURE_CUBE_MAP,y);let k;if(qe){Fe&&rt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ne,We,Te.width,Te.height);for(let $=0;$<6;$++){k=de[$].mipmaps;for(let ce=0;ce<k.length;ce++){let oe=k[ce];y.format!==ai?Re!==null?Fe?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,0,0,oe.width,oe.height,Re,oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,We,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,0,0,oe.width,oe.height,Re,fe,oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce,We,oe.width,oe.height,0,Re,fe,oe.data)}}}else{if(k=y.mipmaps,Fe&&rt){k.length>0&&ne++;let $=Se(de[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ne,We,$.width,$.height)}for(let $=0;$<6;$++)if(Z){Fe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,de[$].width,de[$].height,Re,fe,de[$].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,de[$].width,de[$].height,0,Re,fe,de[$].data);for(let ce=0;ce<k.length;ce++){let Le=k[ce].image[$].image;Fe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,0,0,Le.width,Le.height,Re,fe,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,We,Le.width,Le.height,0,Re,fe,Le.data)}}else{Fe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Re,fe,de[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,Re,fe,de[$]);for(let ce=0;ce<k.length;ce++){let oe=k[ce];Fe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,0,0,Re,fe,oe.image[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ce+1,We,Re,fe,oe.image[$])}}}m(y)&&p(s.TEXTURE_CUBE_MAP),j.__version=J.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ve(E,y,F,X,J,j){let xe=r.convert(F.format,F.colorSpace),ae=r.convert(F.type),ue=_(F.internalFormat,xe,ae,F.colorSpace),qe=i.get(y),Z=i.get(F);if(Z.__renderTarget=y,!qe.__hasExternalTextures){let de=Math.max(1,y.width>>j),Te=Math.max(1,y.height>>j);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?t.texImage3D(J,j,ue,de,Te,y.depth,0,xe,ae,null):t.texImage2D(J,j,ue,de,Te,0,xe,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),Ge(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,J,Z.__webglTexture,0,Ve(y)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,J,Z.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(E,y,F){if(s.bindRenderbuffer(s.RENDERBUFFER,E),y.depthBuffer){let X=y.depthTexture,J=X&&X.isDepthTexture?X.type:null,j=x(y.stencilBuffer,J),xe=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=Ve(y);Ge(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,j,y.width,y.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,j,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,j,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,E)}else{let X=y.textures;for(let J=0;J<X.length;J++){let j=X[J],xe=r.convert(j.format,j.colorSpace),ae=r.convert(j.type),ue=_(j.internalFormat,xe,ae,j.colorSpace),qe=Ve(y);F&&Ge(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,ue,y.width,y.height):Ge(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe,ue,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ue,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(y.depthTexture);X.__renderTarget=y,(!X.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Y(y.depthTexture,0);let J=X.__webglTexture,j=Ve(y);if(y.depthTexture.format===ss)Ge(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(y.depthTexture.format===us)Ge(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ie(E){let y=i.get(E),F=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let X=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),X){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=X}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ae(y.__webglFramebuffer,E)}else if(F){y.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[X]),y.__webglDepthbuffer[X]===void 0)y.__webglDepthbuffer[X]=s.createRenderbuffer(),re(y.__webglDepthbuffer[X],E,!1);else{let J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,j)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),re(y.__webglDepthbuffer,E,!1);else{let X=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,X,s.RENDERBUFFER,J)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(E,y,F){let X=i.get(E);y!==void 0&&ve(X.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Ie(E)}function ut(E){let y=E.texture,F=i.get(E),X=i.get(y);E.addEventListener("dispose",C);let J=E.textures,j=E.isWebGLCubeRenderTarget===!0,xe=J.length>1;if(xe||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=y.version,a.memory.textures++),j){F.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[ae]=[];for(let ue=0;ue<y.mipmaps.length;ue++)F.__webglFramebuffer[ae][ue]=s.createFramebuffer()}else F.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let ae=0;ae<y.mipmaps.length;ae++)F.__webglFramebuffer[ae]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(xe)for(let ae=0,ue=J.length;ae<ue;ae++){let qe=i.get(J[ae]);qe.__webglTexture===void 0&&(qe.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&Ge(E)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ae=0;ae<J.length;ae++){let ue=J[ae];F.__webglColorRenderbuffer[ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ae]);let qe=r.convert(ue.format,ue.colorSpace),Z=r.convert(ue.type),de=_(ue.internalFormat,qe,Z,ue.colorSpace,E.isXRRenderTarget===!0),Te=Ve(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,de,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,F.__webglColorRenderbuffer[ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),re(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),ze(s.TEXTURE_CUBE_MAP,y);for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0)for(let ue=0;ue<y.mipmaps.length;ue++)ve(F.__webglFramebuffer[ae][ue],E,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ue);else ve(F.__webglFramebuffer[ae],E,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(y)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ae=0,ue=J.length;ae<ue;ae++){let qe=J[ae],Z=i.get(qe);t.bindTexture(s.TEXTURE_2D,Z.__webglTexture),ze(s.TEXTURE_2D,qe),ve(F.__webglFramebuffer,E,qe,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,0),m(qe)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ae=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,X.__webglTexture),ze(ae,y),y.mipmaps&&y.mipmaps.length>0)for(let ue=0;ue<y.mipmaps.length;ue++)ve(F.__webglFramebuffer[ue],E,y,s.COLOR_ATTACHMENT0,ae,ue);else ve(F.__webglFramebuffer,E,y,s.COLOR_ATTACHMENT0,ae,0);m(y)&&p(ae),t.unbindTexture()}E.depthBuffer&&Ie(E)}function je(E){let y=E.textures;for(let F=0,X=y.length;F<X;F++){let J=y[F];if(m(J)){let j=b(E),xe=i.get(J).__webglTexture;t.bindTexture(j,xe),p(j),t.unbindTexture()}}}let pt=[],N=[];function Xt(E){if(E.samples>0){if(Ge(E)===!1){let y=E.textures,F=E.width,X=E.height,J=s.COLOR_BUFFER_BIT,j=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=i.get(E),ae=y.length>1;if(ae)for(let ue=0;ue<y.length;ue++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ue=0;ue<y.length;ue++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[ue]);let qe=i.get(y[ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qe,0)}s.blitFramebuffer(0,0,F,X,0,0,F,X,J,s.NEAREST),l===!0&&(pt.length=0,N.length=0,pt.push(s.COLOR_ATTACHMENT0+ue),E.depthBuffer&&E.resolveDepthBuffer===!1&&(pt.push(j),N.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ae)for(let ue=0;ue<y.length;ue++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,xe.__webglColorRenderbuffer[ue]);let qe=i.get(y[ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Ve(E){return Math.min(n.maxSamples,E.samples)}function Ge(E){let y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function we(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function ot(E,y){let F=E.colorSpace,X=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==tn&&F!==ji&&(Xe.getTransfer(F)===et?(X!==ai||J!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function Se(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=He,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ge}function f0(s,e){function t(i,n=ji){let r,a=Xe.getTransfer(n);if(i===Pi)return s.UNSIGNED_BYTE;if(i===Wl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===jl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Oh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Nh)return s.BYTE;if(i===Fh)return s.SHORT;if(i===Bs)return s.UNSIGNED_SHORT;if(i===Gl)return s.INT;if(i===Mn)return s.UNSIGNED_INT;if(i===pi)return s.FLOAT;if(i===Lt)return s.HALF_FLOAT;if(i===Bh)return s.ALPHA;if(i===zh)return s.RGB;if(i===ai)return s.RGBA;if(i===Hh)return s.LUMINANCE;if(i===kh)return s.LUMINANCE_ALPHA;if(i===ss)return s.DEPTH_COMPONENT;if(i===us)return s.DEPTH_STENCIL;if(i===ql)return s.RED;if(i===Xl)return s.RED_INTEGER;if(i===Vh)return s.RG;if(i===$l)return s.RG_INTEGER;if(i===Yl)return s.RGBA_INTEGER;if(i===Br||i===zr||i===Hr||i===kr)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eo||i===To||i===Ao||i===Co)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ro||i===Po||i===Io)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ro||i===Po)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Io)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Do||i===Lo||i===Uo||i===No||i===Fo||i===Oo||i===Bo||i===zo||i===Ho||i===ko||i===Vo||i===Go||i===Wo||i===jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Do)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===No)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ho)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ko)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Go)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jo)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vr||i===qo||i===Xo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vr)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gh||i===$o||i===Yo||i===Jo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var fl=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},vt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},p0={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},m0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g0=`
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

}`,pl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new Ot,r=e.properties.get(n);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Be({vertexShader:m0,fragmentShader:g0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Me(new Ht(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ml=class extends Ji{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,v=new pl,m=t.getContextAttributes(),p=null,b=null,_=[],x=[],R=new te,T=null,C=new St;C.viewport=new Je;let I=new St;I.viewport=new Je;let w=[C,I],S=new fl,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=_[q];return ee===void 0&&(ee=new Us,_[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=_[q];return ee===void 0&&(ee=new Us,_[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=_[q];return ee===void 0&&(ee=new Us,_[q]=ee),ee.getHandSpace()};function O(q){let ee=x.indexOf(q.inputSource);if(ee===-1)return;let ve=_[ee];ve!==void 0&&(ve.update(q.inputSource,q.frame,c||a),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",Y);for(let q=0;q<_.length;q++){let ee=x[q];ee!==null&&(x[q]=null,_[q].disconnect(ee))}P=null,H=null,v.reset(),e.setRenderTarget(p),f=null,u=null,d=null,n=null,b=null,nt.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(p=e.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",V),n.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),n.renderState.layers===void 0){let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,ee),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new xt(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,ve=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?us:ss,ve=m.stencil?hs:Mn);let Ae={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(Ae),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new xt(u.textureWidth,u.textureHeight,{format:ai,type:Pi,depthTexture:new Qr(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),nt.setContext(n),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(q){for(let ee=0;ee<q.removed.length;ee++){let ve=q.removed[ee],re=x.indexOf(ve);re>=0&&(x[re]=null,_[re].disconnect(ve))}for(let ee=0;ee<q.added.length;ee++){let ve=q.added[ee],re=x.indexOf(ve);if(re===-1){for(let Ie=0;Ie<_.length;Ie++)if(Ie>=x.length){x.push(ve),re=Ie;break}else if(x[Ie]===null){x[Ie]=ve,re=Ie;break}if(re===-1)break}let Ae=_[re];Ae&&Ae.connect(ve)}}let W=new A,Q=new A;function G(q,ee,ve){W.setFromMatrixPosition(ee.matrixWorld),Q.setFromMatrixPosition(ve.matrixWorld);let re=W.distanceTo(Q),Ae=ee.projectionMatrix.elements,Ie=ve.projectionMatrix.elements,He=Ae[14]/(Ae[10]-1),ut=Ae[14]/(Ae[10]+1),je=(Ae[9]+1)/Ae[5],pt=(Ae[9]-1)/Ae[5],N=(Ae[8]-1)/Ae[0],Xt=(Ie[8]+1)/Ie[0],Ve=He*N,Ge=He*Xt,we=re/(-N+Xt),ot=we*-N;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ot),q.translateZ(we),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ae[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Se=He+we,E=ut+we,y=Ve-ot,F=Ge+(re-ot),X=je*ut/E*Se,J=pt*ut/E*Se;q.projectionMatrix.makePerspective(y,F,X,J,Se,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function se(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let ee=q.near,ve=q.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),S.near=I.near=C.near=ee,S.far=I.far=C.far=ve,(P!==S.near||H!==S.far)&&(n.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,H=S.far),C.layers.mask=q.layers.mask|2,I.layers.mask=q.layers.mask|4,S.layers.mask=C.layers.mask|I.layers.mask;let re=q.parent,Ae=S.cameras;se(S,re);for(let Ie=0;Ie<Ae.length;Ie++)se(Ae[Ie],re);Ae.length===2?G(S,C,I):S.projectionMatrix.copy(C.projectionMatrix),he(q,S,re)};function he(q,ee,ve){ve===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Qo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let be=null;function ze(q,ee){if(h=ee.getViewerPose(c||a),g=ee,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let re=!1;ve.length!==S.cameras.length&&(S.cameras.length=0,re=!0);for(let Ie=0;Ie<ve.length;Ie++){let He=ve[Ie],ut=null;if(f!==null)ut=f.getViewport(He);else{let pt=d.getViewSubImage(u,He);ut=pt.viewport,Ie===0&&(e.setRenderTargetTextures(b,pt.colorTexture,u.ignoreDepthValues?void 0:pt.depthStencilTexture),e.setRenderTarget(b))}let je=w[Ie];je===void 0&&(je=new St,je.layers.enable(Ie),je.viewport=new Je,w[Ie]=je),je.matrix.fromArray(He.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(He.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ut.x,ut.y,ut.width,ut.height),Ie===0&&(S.matrix.copy(je.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),re===!0&&S.cameras.push(je)}let Ae=n.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){let Ie=d.getDepthInformation(ve[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,n.renderState)}}for(let ve=0;ve<_.length;ve++){let re=x[ve],Ae=_[ve];re!==null&&Ae!==void 0&&Ae.update(re,ee,c||a)}be&&be(q,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}let nt=new Yh;nt.setAnimationLoop(ze),this.setAnimationLoop=function(q){be=q},this.dispose=function(){}}},gn=new vi,v0=new ke;function x0(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,$h(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,b,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ft&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ft&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,x=b.envMapRotation;_&&(m.envMap.value=_,gn.copy(x),gn.x*=-1,gn.y*=-1,gn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(gn.y*=-1,gn.z*=-1),m.envMapRotation.value.setFromMatrix4(v0.makeRotationFromEuler(gn)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function _0(s,e,t,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let x=_.program;i.uniformBlockBinding(b,x)}function c(b,_){let x=n[b.id];x===void 0&&(g(b),x=h(b),n[b.id]=x,b.addEventListener("dispose",m));let R=_.program;i.updateUBOMapping(b,R);let T=e.render.frame;r[b.id]!==T&&(u(b),r[b.id]=T)}function h(b){let _=d();b.__bindingPointIndex=_;let x=s.createBuffer(),R=b.__size,T=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,R,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,x),x}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let _=n[b.id],x=b.uniforms,R=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,C=x.length;T<C;T++){let I=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,S=I.length;w<S;w++){let P=I[w];if(f(P,T,w,R)===!0){let H=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],V=0;for(let Y=0;Y<O.length;Y++){let W=O[Y],Q=v(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,H+V,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,_,x,R){let T=b.value,C=_+"_"+x;if(R[C]===void 0)return typeof T=="number"||typeof T=="boolean"?R[C]=T:R[C]=T.clone(),!0;{let I=R[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return R[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(b){let _=b.uniforms,x=0,R=16;for(let C=0,I=_.length;C<I;C++){let w=Array.isArray(_[C])?_[C]:[_[C]];for(let S=0,P=w.length;S<P;S++){let H=w[S],O=Array.isArray(H.value)?H.value:[H.value];for(let V=0,Y=O.length;V<Y;V++){let W=O[V],Q=v(W),G=x%R,se=G%Q.boundary,he=G+se;x+=se,he!==0&&R-he<Q.storage&&(x+=R-he),H.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=Q.storage}}}let T=x%R;return T>0&&(x+=R-T),b.__size=x,b.__cache={},this}function v(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function p(){for(let b in n)s.deleteBuffer(n[b]);a=[],n={},r={}}return{bind:l,update:c,dispose:p}}var ea=class{constructor(e={}){let{canvas:t=Sd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this.toneMapping=Xi,this.toneMappingExposure=1;let x=this,R=!1,T=0,C=0,I=null,w=-1,S=null,P=new Je,H=new Je,O=null,V=new ye(0),Y=0,W=t.width,Q=t.height,G=1,se=null,he=null,be=new Je(0,0,W,Q),ze=new Je(0,0,W,Q),nt=!1,q=new ks,ee=!1,ve=!1,re=new ke,Ae=new ke,Ie=new A,He=new Je,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function pt(){return I===null?G:1}let N=i;function Xt(M,L){return t.getContext(M,L)}try{let M={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",oe,!1),N===null){let L="webgl2";if(N=Xt(L,M),N===null)throw Xt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ve,Ge,we,ot,Se,E,y,F,X,J,j,xe,ae,ue,qe,Z,de,Te,Re,fe,We,Fe,rt,D;function ne(){Ve=new Nm(N),Ve.init(),Fe=new f0(N,Ve),Ge=new Rm(N,Ve,e,Fe),we=new h0(N,Ve),Ge.reverseDepthBuffer&&u&&we.buffers.depth.setReversed(!0),ot=new Bm(N),Se=new Zg,E=new d0(N,Ve,we,Se,Ge,Fe,ot),y=new Im(x),F=new Um(x),X=new Wd(N),rt=new Am(N,X),J=new Fm(N,X,ot,rt),j=new Hm(N,J,X,ot),Re=new zm(N,Ge,E),Z=new Pm(Se),xe=new Jg(x,y,F,Ve,Ge,rt,Z),ae=new x0(x,Se),ue=new Qg,qe=new r0(Ve),Te=new Tm(x,y,F,we,j,f,l),de=new l0(x,j,Ge),D=new _0(N,ot,Ge,we),fe=new Cm(N,Ve,ot),We=new Om(N,Ve,ot),ot.programs=xe.programs,x.capabilities=Ge,x.extensions=Ve,x.properties=Se,x.renderLists=ue,x.shadowMap=de,x.state=we,x.info=ot}ne();let k=new ml(x,N);this.xr=k,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=Ve.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ve.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize(W,Q,!1))},this.getSize=function(M){return M.set(W,Q)},this.setSize=function(M,L,B=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=M,Q=L,t.width=Math.floor(M*G),t.height=Math.floor(L*G),B===!0&&(t.style.width=M+"px",t.style.height=L+"px"),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(W*G,Q*G).floor()},this.setDrawingBufferSize=function(M,L,B){W=M,Q=L,G=B,t.width=Math.floor(M*B),t.height=Math.floor(L*B),this.setViewport(0,0,M,L)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(be)},this.setViewport=function(M,L,B,z){M.isVector4?be.set(M.x,M.y,M.z,M.w):be.set(M,L,B,z),we.viewport(P.copy(be).multiplyScalar(G).round())},this.getScissor=function(M){return M.copy(ze)},this.setScissor=function(M,L,B,z){M.isVector4?ze.set(M.x,M.y,M.z,M.w):ze.set(M,L,B,z),we.scissor(H.copy(ze).multiplyScalar(G).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(M){we.setScissorTest(nt=M)},this.setOpaqueSort=function(M){se=M},this.setTransparentSort=function(M){he=M},this.getClearColor=function(M){return M.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(M=!0,L=!0,B=!0){let z=0;if(M){let U=!1;if(I!==null){let K=I.texture.format;U=K===Yl||K===$l||K===Xl}if(U){let K=I.texture.type,le=K===Pi||K===Mn||K===Bs||K===hs||K===Wl||K===jl,pe=Te.getClearColor(),me=Te.getClearAlpha(),Pe=pe.r,Ue=pe.g,ge=pe.b;le?(g[0]=Pe,g[1]=Ue,g[2]=ge,g[3]=me,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Pe,v[1]=Ue,v[2]=ge,v[3]=me,N.clearBufferiv(N.COLOR,0,v))}else z|=N.COLOR_BUFFER_BIT}L&&(z|=N.DEPTH_BUFFER_BIT),B&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),ue.dispose(),qe.dispose(),Se.dispose(),y.dispose(),F.dispose(),j.dispose(),rt.dispose(),D.dispose(),xe.dispose(),k.dispose(),k.removeEventListener("sessionstart",fc),k.removeEventListener("sessionend",pc),hn.stop()};function $(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let M=ot.autoReset,L=de.enabled,B=de.autoUpdate,z=de.needsUpdate,U=de.type;ne(),ot.autoReset=M,de.enabled=L,de.autoUpdate=B,de.needsUpdate=z,de.type=U}function oe(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Le(M){let L=M.target;L.removeEventListener("dispose",Le),dt(L)}function dt(M){At(M),Se.remove(M)}function At(M){let L=Se.get(M).programs;L!==void 0&&(L.forEach(function(B){xe.releaseProgram(B)}),M.isShaderMaterial&&xe.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,B,z,U,K){L===null&&(L=ut);let le=U.isMesh&&U.matrixWorld.determinant()<0,pe=Du(M,L,B,z,U);we.setMaterial(z,le);let me=B.index,Pe=1;if(z.wireframe===!0){if(me=J.getWireframeAttribute(B),me===void 0)return;Pe=2}let Ue=B.drawRange,ge=B.attributes.position,$e=Ue.start*Pe,at=(Ue.start+Ue.count)*Pe;K!==null&&($e=Math.max($e,K.start*Pe),at=Math.min(at,(K.start+K.count)*Pe)),me!==null?($e=Math.max($e,0),at=Math.min(at,me.count)):ge!=null&&($e=Math.max($e,0),at=Math.min(at,ge.count));let lt=at-$e;if(lt<0||lt===1/0)return;rt.setup(U,z,pe,B,me);let Nt,Ze=fe;if(me!==null&&(Nt=X.get(me),Ze=We,Ze.setIndex(Nt)),U.isMesh)z.wireframe===!0?(we.setLineWidth(z.wireframeLinewidth*pt()),Ze.setMode(N.LINES)):Ze.setMode(N.TRIANGLES);else if(U.isLine){let _e=z.linewidth;_e===void 0&&(_e=1),we.setLineWidth(_e*pt()),U.isLineSegments?Ze.setMode(N.LINES):U.isLineLoop?Ze.setMode(N.LINE_LOOP):Ze.setMode(N.LINE_STRIP)}else U.isPoints?Ze.setMode(N.POINTS):U.isSprite&&Ze.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Ze.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))Ze.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let _e=U._multiDrawStarts,yi=U._multiDrawCounts,Ke=U._multiDrawCount,ii=me?X.get(me).bytesPerElement:1,Fn=Se.get(z).currentProgram.getUniforms();for(let kt=0;kt<Ke;kt++)Fn.setValue(N,"_gl_DrawID",kt),Ze.render(_e[kt]/ii,yi[kt])}else if(U.isInstancedMesh)Ze.renderInstances($e,lt,U.count);else if(B.isInstancedBufferGeometry){let _e=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,yi=Math.min(B.instanceCount,_e);Ze.renderInstances($e,lt,yi)}else Ze.render($e,lt)};function Qe(M,L,B){M.transparent===!0&&M.side===Ai&&M.forceSinglePass===!1?(M.side=Ft,M.needsUpdate=!0,lr(M,L,B),M.side=Yi,M.needsUpdate=!0,lr(M,L,B),M.side=Ai):lr(M,L,B)}this.compile=function(M,L,B=null){B===null&&(B=M),p=qe.get(B),p.init(L),_.push(p),B.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),M!==B&&M.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let z=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let K=U.material;if(K)if(Array.isArray(K))for(let le=0;le<K.length;le++){let pe=K[le];Qe(pe,B,U),z.add(pe)}else Qe(K,B,U),z.add(K)}),_.pop(),p=null,z},this.compileAsync=function(M,L,B=null){let z=this.compile(M,L,B);return new Promise(U=>{function K(){if(z.forEach(function(le){Se.get(le).currentProgram.isReady()&&z.delete(le)}),z.size===0){U(M);return}setTimeout(K,10)}Ve.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let ti=null;function _i(M){ti&&ti(M)}function fc(){hn.stop()}function pc(){hn.start()}let hn=new Yh;hn.setAnimationLoop(_i),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(M){ti=M,k.setAnimationLoop(M),M===null?hn.stop():hn.start()},k.addEventListener("sessionstart",fc),k.addEventListener("sessionend",pc),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(L),L=k.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,L,I),p=qe.get(M,_.length),p.init(L),_.push(p),Ae.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),q.setFromProjectionMatrix(Ae),ve=this.localClippingEnabled,ee=Z.init(this.clippingPlanes,ve),m=ue.get(M,b.length),m.init(),b.push(m),k.enabled===!0&&k.isPresenting===!0){let K=x.xr.getDepthSensingMesh();K!==null&&Ra(K,L,-1/0,x.sortObjects)}Ra(M,L,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(se,he),je=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,je&&Te.addToRenderList(m,M),this.info.render.frame++,ee===!0&&Z.beginShadows();let B=p.state.shadowsArray;de.render(B,M,L),ee===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,U=m.transmissive;if(p.setupLights(),L.isArrayCamera){let K=L.cameras;if(U.length>0)for(let le=0,pe=K.length;le<pe;le++){let me=K[le];gc(z,U,M,me)}je&&Te.render(M);for(let le=0,pe=K.length;le<pe;le++){let me=K[le];mc(m,M,me,me.viewport)}}else U.length>0&&gc(z,U,M,L),je&&Te.render(M),mc(m,M,L);I!==null&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),M.isScene===!0&&M.onAfterRender(x,M,L),rt.resetDefaultState(),w=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],ee===!0&&Z.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ra(M,L,B,z){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)B=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||q.intersectsSprite(M)){z&&He.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ae);let le=j.update(M),pe=M.material;pe.visible&&m.push(M,le,pe,B,He.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||q.intersectsObject(M))){let le=j.update(M),pe=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),He.copy(M.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),He.copy(le.boundingSphere.center)),He.applyMatrix4(M.matrixWorld).applyMatrix4(Ae)),Array.isArray(pe)){let me=le.groups;for(let Pe=0,Ue=me.length;Pe<Ue;Pe++){let ge=me[Pe],$e=pe[ge.materialIndex];$e&&$e.visible&&m.push(M,le,$e,B,He.z,ge)}}else pe.visible&&m.push(M,le,pe,B,He.z,null)}}let K=M.children;for(let le=0,pe=K.length;le<pe;le++)Ra(K[le],L,B,z)}function mc(M,L,B,z){let U=M.opaque,K=M.transmissive,le=M.transparent;p.setupLightsView(B),ee===!0&&Z.setGlobalState(x.clippingPlanes,B),z&&we.viewport(P.copy(z)),U.length>0&&or(U,L,B),K.length>0&&or(K,L,B),le.length>0&&or(le,L,B),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function gc(M,L,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new xt(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Lt:Pi,minFilter:bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let K=p.state.transmissionRenderTarget[z.id],le=z.viewport||P;K.setSize(le.z,le.w);let pe=x.getRenderTarget();x.setRenderTarget(K),x.getClearColor(V),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),je&&Te.render(B);let me=x.toneMapping;x.toneMapping=Xi;let Pe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),ee===!0&&Z.setGlobalState(x.clippingPlanes,z),or(M,B,z),E.updateMultisampleRenderTarget(K),E.updateRenderTargetMipmap(K),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ge=0,$e=L.length;ge<$e;ge++){let at=L[ge],lt=at.object,Nt=at.geometry,Ze=at.material,_e=at.group;if(Ze.side===Ai&&lt.layers.test(z.layers)){let yi=Ze.side;Ze.side=Ft,Ze.needsUpdate=!0,vc(lt,B,z,Nt,Ze,_e),Ze.side=yi,Ze.needsUpdate=!0,Ue=!0}}Ue===!0&&(E.updateMultisampleRenderTarget(K),E.updateRenderTargetMipmap(K))}x.setRenderTarget(pe),x.setClearColor(V,Y),Pe!==void 0&&(z.viewport=Pe),x.toneMapping=me}function or(M,L,B){let z=L.isScene===!0?L.overrideMaterial:null;for(let U=0,K=M.length;U<K;U++){let le=M[U],pe=le.object,me=le.geometry,Pe=z===null?le.material:z,Ue=le.group;pe.layers.test(B.layers)&&vc(pe,L,B,me,Pe,Ue)}}function vc(M,L,B,z,U,K){M.onBeforeRender(x,L,B,z,U,K),M.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(x,L,B,z,M,K),U.transparent===!0&&U.side===Ai&&U.forceSinglePass===!1?(U.side=Ft,U.needsUpdate=!0,x.renderBufferDirect(B,L,z,U,M,K),U.side=Yi,U.needsUpdate=!0,x.renderBufferDirect(B,L,z,U,M,K),U.side=Ai):x.renderBufferDirect(B,L,z,U,M,K),M.onAfterRender(x,L,B,z,U,K)}function lr(M,L,B){L.isScene!==!0&&(L=ut);let z=Se.get(M),U=p.state.lights,K=p.state.shadowsArray,le=U.state.version,pe=xe.getParameters(M,U.state,K,L,B),me=xe.getProgramCacheKey(pe),Pe=z.programs;z.environment=M.isMeshStandardMaterial?L.environment:null,z.fog=L.fog,z.envMap=(M.isMeshStandardMaterial?F:y).get(M.envMap||z.environment),z.envMapRotation=z.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Pe===void 0&&(M.addEventListener("dispose",Le),Pe=new Map,z.programs=Pe);let Ue=Pe.get(me);if(Ue!==void 0){if(z.currentProgram===Ue&&z.lightsStateVersion===le)return _c(M,pe),Ue}else pe.uniforms=xe.getUniforms(M),M.onBeforeCompile(pe,x),Ue=xe.acquireProgram(pe,me),Pe.set(me,Ue),z.uniforms=pe.uniforms;let ge=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ge.clippingPlanes=Z.uniform),_c(M,pe),z.needsLights=Uu(M),z.lightsStateVersion=le,z.needsLights&&(ge.ambientLightColor.value=U.state.ambient,ge.lightProbe.value=U.state.probe,ge.directionalLights.value=U.state.directional,ge.directionalLightShadows.value=U.state.directionalShadow,ge.spotLights.value=U.state.spot,ge.spotLightShadows.value=U.state.spotShadow,ge.rectAreaLights.value=U.state.rectArea,ge.ltc_1.value=U.state.rectAreaLTC1,ge.ltc_2.value=U.state.rectAreaLTC2,ge.pointLights.value=U.state.point,ge.pointLightShadows.value=U.state.pointShadow,ge.hemisphereLights.value=U.state.hemi,ge.directionalShadowMap.value=U.state.directionalShadowMap,ge.directionalShadowMatrix.value=U.state.directionalShadowMatrix,ge.spotShadowMap.value=U.state.spotShadowMap,ge.spotLightMatrix.value=U.state.spotLightMatrix,ge.spotLightMap.value=U.state.spotLightMap,ge.pointShadowMap.value=U.state.pointShadowMap,ge.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=Ue,z.uniformsList=null,Ue}function xc(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=as.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function _c(M,L){let B=Se.get(M);B.outputColorSpace=L.outputColorSpace,B.batching=L.batching,B.batchingColor=L.batchingColor,B.instancing=L.instancing,B.instancingColor=L.instancingColor,B.instancingMorph=L.instancingMorph,B.skinning=L.skinning,B.morphTargets=L.morphTargets,B.morphNormals=L.morphNormals,B.morphColors=L.morphColors,B.morphTargetsCount=L.morphTargetsCount,B.numClippingPlanes=L.numClippingPlanes,B.numIntersection=L.numClipIntersection,B.vertexAlphas=L.vertexAlphas,B.vertexTangents=L.vertexTangents,B.toneMapping=L.toneMapping}function Du(M,L,B,z,U){L.isScene!==!0&&(L=ut),E.resetTextureUnits();let K=L.fog,le=z.isMeshStandardMaterial?L.environment:null,pe=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:tn,me=(z.isMeshStandardMaterial?F:y).get(z.envMap||le),Pe=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ue=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ge=!!B.morphAttributes.position,$e=!!B.morphAttributes.normal,at=!!B.morphAttributes.color,lt=Xi;z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(lt=x.toneMapping);let Nt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Ze=Nt!==void 0?Nt.length:0,_e=Se.get(z),yi=p.state.lights;if(ee===!0&&(ve===!0||M!==S)){let $t=M===S&&z.id===w;Z.setState(z,M,$t)}let Ke=!1;z.version===_e.__version?(_e.needsLights&&_e.lightsStateVersion!==yi.state.version||_e.outputColorSpace!==pe||U.isBatchedMesh&&_e.batching===!1||!U.isBatchedMesh&&_e.batching===!0||U.isBatchedMesh&&_e.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&_e.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&_e.instancing===!1||!U.isInstancedMesh&&_e.instancing===!0||U.isSkinnedMesh&&_e.skinning===!1||!U.isSkinnedMesh&&_e.skinning===!0||U.isInstancedMesh&&_e.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&_e.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&_e.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&_e.instancingMorph===!1&&U.morphTexture!==null||_e.envMap!==me||z.fog===!0&&_e.fog!==K||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==Z.numPlanes||_e.numIntersection!==Z.numIntersection)||_e.vertexAlphas!==Pe||_e.vertexTangents!==Ue||_e.morphTargets!==ge||_e.morphNormals!==$e||_e.morphColors!==at||_e.toneMapping!==lt||_e.morphTargetsCount!==Ze)&&(Ke=!0):(Ke=!0,_e.__version=z.version);let ii=_e.currentProgram;Ke===!0&&(ii=lr(z,L,U));let Fn=!1,kt=!1,ys=!1,ct=ii.getUniforms(),hi=_e.uniforms;if(we.useProgram(ii.program)&&(Fn=!0,kt=!0,ys=!0),z.id!==w&&(w=z.id,kt=!0),Fn||S!==M){we.buffers.depth.getReversed()?(re.copy(M.projectionMatrix),Ed(re),Td(re),ct.setValue(N,"projectionMatrix",re)):ct.setValue(N,"projectionMatrix",M.projectionMatrix),ct.setValue(N,"viewMatrix",M.matrixWorldInverse);let Oi=ct.map.cameraPosition;Oi!==void 0&&Oi.setValue(N,Ie.setFromMatrixPosition(M.matrixWorld)),Ge.logarithmicDepthBuffer&&ct.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ct.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,kt=!0,ys=!0)}if(U.isSkinnedMesh){ct.setOptional(N,U,"bindMatrix"),ct.setOptional(N,U,"bindMatrixInverse");let $t=U.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),ct.setValue(N,"boneTexture",$t.boneTexture,E))}U.isBatchedMesh&&(ct.setOptional(N,U,"batchingTexture"),ct.setValue(N,"batchingTexture",U._matricesTexture,E),ct.setOptional(N,U,"batchingIdTexture"),ct.setValue(N,"batchingIdTexture",U._indirectTexture,E),ct.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&ct.setValue(N,"batchingColorTexture",U._colorsTexture,E));let bs=B.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0)&&Re.update(U,B,ii),(kt||_e.receiveShadow!==U.receiveShadow)&&(_e.receiveShadow=U.receiveShadow,ct.setValue(N,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(hi.envMap.value=me,hi.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&L.environment!==null&&(hi.envMapIntensity.value=L.environmentIntensity),kt&&(ct.setValue(N,"toneMappingExposure",x.toneMappingExposure),_e.needsLights&&Lu(hi,ys),K&&z.fog===!0&&ae.refreshFogUniforms(hi,K),ae.refreshMaterialUniforms(hi,z,G,Q,p.state.transmissionRenderTarget[M.id]),as.upload(N,xc(_e),hi,E)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(as.upload(N,xc(_e),hi,E),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ct.setValue(N,"center",U.center),ct.setValue(N,"modelViewMatrix",U.modelViewMatrix),ct.setValue(N,"normalMatrix",U.normalMatrix),ct.setValue(N,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let $t=z.uniformsGroups;for(let Oi=0,Bi=$t.length;Oi<Bi;Oi++){let yc=$t[Oi];D.update(yc,ii),D.bind(yc,ii)}}return ii}function Lu(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Uu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(M,L,B){Se.get(M.texture).__webglTexture=L,Se.get(M.depthTexture).__webglTexture=B;let z=Se.get(M);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,L){let B=Se.get(M);B.__webglFramebuffer=L,B.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,B=0){I=M,T=L,C=B;let z=!0,U=null,K=!1,le=!1;if(M){let me=Se.get(M);if(me.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(N.FRAMEBUFFER,null),z=!1;else if(me.__webglFramebuffer===void 0)E.setupRenderTarget(M);else if(me.__hasExternalTextures)E.rebindTextures(M,Se.get(M.texture).__webglTexture,Se.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ge=M.depthTexture;if(me.__boundDepthTexture!==ge){if(ge!==null&&Se.has(ge)&&(M.width!==ge.image.width||M.height!==ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(M)}}let Pe=M.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(le=!0);let Ue=Se.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ue[L])?U=Ue[L][B]:U=Ue[L],K=!0):M.samples>0&&E.useMultisampledRTT(M)===!1?U=Se.get(M).__webglMultisampledFramebuffer:Array.isArray(Ue)?U=Ue[B]:U=Ue,P.copy(M.viewport),H.copy(M.scissor),O=M.scissorTest}else P.copy(be).multiplyScalar(G).floor(),H.copy(ze).multiplyScalar(G).floor(),O=nt;if(we.bindFramebuffer(N.FRAMEBUFFER,U)&&z&&we.drawBuffers(M,U),we.viewport(P),we.scissor(H),we.setScissorTest(O),K){let me=Se.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,me.__webglTexture,B)}else if(le){let me=Se.get(M.texture),Pe=L||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,me.__webglTexture,B||0,Pe)}w=-1},this.readRenderTargetPixels=function(M,L,B,z,U,K,le){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&le!==void 0&&(pe=pe[le]),pe){we.bindFramebuffer(N.FRAMEBUFFER,pe);try{let me=M.texture,Pe=me.format,Ue=me.type;if(!Ge.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-z&&B>=0&&B<=M.height-U&&N.readPixels(L,B,z,U,Fe.convert(Pe),Fe.convert(Ue),K)}finally{let me=I!==null?Se.get(I).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,me)}}},this.readRenderTargetPixelsAsync=async function(M,L,B,z,U,K,le){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&le!==void 0&&(pe=pe[le]),pe){let me=M.texture,Pe=me.format,Ue=me.type;if(!Ge.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=M.width-z&&B>=0&&B<=M.height-U){we.bindFramebuffer(N.FRAMEBUFFER,pe);let ge=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ge),N.bufferData(N.PIXEL_PACK_BUFFER,K.byteLength,N.STREAM_READ),N.readPixels(L,B,z,U,Fe.convert(Pe),Fe.convert(Ue),0);let $e=I!==null?Se.get(I).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,$e);let at=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await wd(N,at,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ge),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,K),N.deleteBuffer(ge),N.deleteSync(at),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,L=null,B=0){M.isTexture!==!0&&(Ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,M=arguments[1]);let z=Math.pow(2,-B),U=Math.floor(M.image.width*z),K=Math.floor(M.image.height*z),le=L!==null?L.x:0,pe=L!==null?L.y:0;E.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,B,0,0,le,pe,U,K),we.unbindTexture()},this.copyTextureToTexture=function(M,L,B=null,z=null,U=0){M.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,M=arguments[1],L=arguments[2],U=arguments[3]||0,B=null);let K,le,pe,me,Pe,Ue,ge,$e,at,lt=M.isCompressedTexture?M.mipmaps[U]:M.image;B!==null?(K=B.max.x-B.min.x,le=B.max.y-B.min.y,pe=B.isBox3?B.max.z-B.min.z:1,me=B.min.x,Pe=B.min.y,Ue=B.isBox3?B.min.z:0):(K=lt.width,le=lt.height,pe=lt.depth||1,me=0,Pe=0,Ue=0),z!==null?(ge=z.x,$e=z.y,at=z.z):(ge=0,$e=0,at=0);let Nt=Fe.convert(L.format),Ze=Fe.convert(L.type),_e;L.isData3DTexture?(E.setTexture3D(L,0),_e=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(E.setTexture2DArray(L,0),_e=N.TEXTURE_2D_ARRAY):(E.setTexture2D(L,0),_e=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let yi=N.getParameter(N.UNPACK_ROW_LENGTH),Ke=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ii=N.getParameter(N.UNPACK_SKIP_PIXELS),Fn=N.getParameter(N.UNPACK_SKIP_ROWS),kt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,lt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,lt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,me),N.pixelStorei(N.UNPACK_SKIP_ROWS,Pe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ue);let ys=M.isDataArrayTexture||M.isData3DTexture,ct=L.isDataArrayTexture||L.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let hi=Se.get(M),bs=Se.get(L),$t=Se.get(hi.__renderTarget),Oi=Se.get(bs.__renderTarget);we.bindFramebuffer(N.READ_FRAMEBUFFER,$t.__webglFramebuffer),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let Bi=0;Bi<pe;Bi++)ys&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(M).__webglTexture,U,Ue+Bi),M.isDepthTexture?(ct&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(L).__webglTexture,U,at+Bi),N.blitFramebuffer(me,Pe,K,le,ge,$e,K,le,N.DEPTH_BUFFER_BIT,N.NEAREST)):ct?N.copyTexSubImage3D(_e,U,ge,$e,at+Bi,me,Pe,K,le):N.copyTexSubImage2D(_e,U,ge,$e,at+Bi,me,Pe,K,le);we.bindFramebuffer(N.READ_FRAMEBUFFER,null),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ct?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(_e,U,ge,$e,at,K,le,pe,Nt,Ze,lt.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(_e,U,ge,$e,at,K,le,pe,Nt,lt.data):N.texSubImage3D(_e,U,ge,$e,at,K,le,pe,Nt,Ze,lt):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,ge,$e,K,le,Nt,Ze,lt.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,ge,$e,lt.width,lt.height,Nt,lt.data):N.texSubImage2D(N.TEXTURE_2D,U,ge,$e,K,le,Nt,Ze,lt);N.pixelStorei(N.UNPACK_ROW_LENGTH,yi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ke),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ii),N.pixelStorei(N.UNPACK_SKIP_ROWS,Fn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,kt),U===0&&L.generateMipmaps&&N.generateMipmap(_e),we.unbindTexture()},this.copyTextureToTexture3D=function(M,L,B=null,z=null,U=0){return M.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,M=arguments[2],L=arguments[3],U=arguments[4]||0),Ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,L,B,z,U)},this.initRenderTarget=function(M){Se.get(M).__webglFramebuffer===void 0&&E.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?E.setTextureCube(M,0):M.isData3DTexture?E.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?E.setTexture2DArray(M,0):E.setTexture2D(M,0),we.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,we.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}},ta=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gs=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},gl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ko,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},It=new A,ia=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),n=tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),i=tt(i,this.array),n=tt(n,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ws=class extends Di{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zn,Ts=new A,Kn=new A,Qn=new A,es=new te,As=new te,eu=new ke,Pr=new A,Cs=new A,Ir=new A,_h=new te,ao=new te,yh=new te,na=class extends Bt{constructor(e=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",Zn===void 0){Zn=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new gl(t,5);Zn.setIndex([0,1,2,0,2,3]),Zn.setAttribute("position",new ia(i,3,0,!1)),Zn.setAttribute("uv",new ia(i,2,3,!1))}this.geometry=Zn,this.material=e,this.center=new te(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Kn.setFromMatrixScale(this.matrixWorld),eu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Kn.multiplyScalar(-Qn.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Dr(Pr.set(-.5,-.5,0),Qn,a,Kn,n,r),Dr(Cs.set(.5,-.5,0),Qn,a,Kn,n,r),Dr(Ir.set(.5,.5,0),Qn,a,Kn,n,r),_h.set(0,0),ao.set(1,0),yh.set(1,1);let o=e.ray.intersectTriangle(Pr,Cs,Ir,!1,Ts);if(o===null&&(Dr(Cs.set(-.5,.5,0),Qn,a,Kn,n,r),ao.set(0,1),o=e.ray.intersectTriangle(Pr,Ir,Cs,!1,Ts),o===null))return;let l=e.ray.origin.distanceTo(Ts);l<e.near||l>e.far||t.push({distance:l,point:Ts.clone(),uv:qi.getInterpolation(Ts,Pr,Cs,Ir,_h,ao,yh,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Dr(s,e,t,i,n,r){es.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(As.x=r*es.x-n*es.y,As.y=n*es.x+r*es.y):As.copy(es),s.copy(e),s.x+=As.x,s.y+=As.y,s.applyMatrix4(eu)}var vl=class extends Ot{constructor(e=null,t=1,i=1,n,r,a,o,l,c=jt,h=jt,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=class extends wt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ts=new ke,bh=new ke,Lr=[],Mh=new Ii,y0=new ke,Rs=new Me,Ps=new Zi,Qi=class extends Me{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ts),Mh.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union(Mh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ts),Ps.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(i),e.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ts),bh.multiplyMatrices(i,ts),Rs.matrixWorld=bh,Rs.raycast(e,Lr);for(let a=0,o=Lr.length;a<o;a++){let l=Lr[a];l.instanceId=r,l.object=this,t.push(l)}Lr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new vl(new Float32Array(n*this.count),n,this.count,ql,pi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var xl=class extends Di{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sh=new ke,_l=new zs,Ur=new Zi,Nr=new A,js=class extends Bt{constructor(e=new mt,t=new xl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(n),Ur.radius+=r,e.ray.intersectsSphere(Ur)===!1)return;Sh.copy(n).invert(),_l.copy(e.ray).applyMatrix4(Sh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,v=f;g<v;g++){let m=c.getX(g);Nr.fromBufferAttribute(d,m),wh(Nr,m,l,n,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,v=f;g<v;g++)Nr.fromBufferAttribute(d,g),wh(Nr,g,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wh(s,e,t,i,n,r,a){let o=_l.distanceSqToPoint(s);if(o<t){let l=new A;_l.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qs=class extends Ot{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],u=i[n+1]-h,f=(a-h)/u;return(n+f)/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=t||(a.isVector2?new te:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new A,n=[],r=[],a=[],o=new A,l=new ke;for(let f=0;f<=e;f++){let g=f/e;n[f]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Pt(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(n[f],r[f])}if(t===!0){let f=Math.acos(Pt(r[0].dot(r[e]),-1,1));f/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),a[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sa=class extends Zt{constructor(e=0,t=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new te){let i=t,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yl=class extends sa{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zl(){let s=0,e=0,t=0,i=0;function n(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,n(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+i*o}}}var Fr=new A,oo=new Zl,lo=new Zl,co=new Zl,Li=class extends Zt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new A){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(Fr.subVectors(n[0],n[1]).add(n[0]),c=Fr);let d=n[o%r],u=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Fr.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Fr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),oo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,m),lo.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,m),co.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(oo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),lo.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),co.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(oo.calc(l),lo.calc(l),co.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new A().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Eh(s,e,t,i,n){let r=(i-e)*.5,a=(n-t)*.5,o=s*s,l=s*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*s+t}function b0(s,e){let t=1-s;return t*t*e}function M0(s,e){return 2*(1-s)*s*e}function S0(s,e){return s*s*e}function Ns(s,e,t,i){return b0(s,e)+M0(s,t)+S0(s,i)}function w0(s,e){let t=1-s;return t*t*t*e}function E0(s,e){let t=1-s;return 3*t*t*s*e}function T0(s,e){return 3*(1-s)*s*s*e}function A0(s,e){return s*s*s*e}function Fs(s,e,t,i,n){return w0(s,e)+E0(s,t)+T0(s,i)+A0(s,n)}var bl=class extends Zt{constructor(e=new te,t=new te,i=new te,n=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new te){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Fs(e,n.x,r.x,a.x,o.x),Fs(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ml=class extends Zt{constructor(e=new A,t=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new A){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Fs(e,n.x,r.x,a.x,o.x),Fs(e,n.y,r.y,a.y,o.y),Fs(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends Zt{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends Zt{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends Zt{constructor(e=new te,t=new te,i=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new te){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(Ns(e,n.x,r.x,a.x),Ns(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends Zt{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(Ns(e,n.x,r.x,a.x),Ns(e,n.y,r.y,a.y),Ns(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends Zt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(Eh(o,l.x,c.x,h.x,d.x),Eh(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new te().fromArray(n))}return this}},Tl=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:Li,CubicBezierCurve:bl,CubicBezierCurve3:Ml,EllipseCurve:sa,LineCurve:Sl,LineCurve3:Xs,QuadraticBezierCurve:wl,QuadraticBezierCurve3:ra,SplineCurve:El}),aa=class extends Zt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Tl[n.type]().fromJSON(n))}return this}};var Sn=class s extends mt{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,v=[],m=i/2,p=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function b(){let x=new A,R=new A,T=0,C=(t-e)/i;for(let I=0;I<=r;I++){let w=[],S=I/r,P=S*(t-e)+e;for(let H=0;H<=n;H++){let O=H/n,V=O*l+o,Y=Math.sin(V),W=Math.cos(V);R.x=P*Y,R.y=-S*i+m,R.z=P*W,d.push(R.x,R.y,R.z),x.set(Y,C,W).normalize(),u.push(x.x,x.y,x.z),f.push(O,1-S),w.push(g++)}v.push(w)}for(let I=0;I<n;I++)for(let w=0;w<r;w++){let S=v[w][I],P=v[w+1][I],H=v[w+1][I+1],O=v[w][I+1];(e>0||w!==0)&&(h.push(S,P,O),T+=3),(t>0||w!==r-1)&&(h.push(P,H,O),T+=3)}c.addGroup(p,T,0),p+=T}function _(x){let R=g,T=new te,C=new A,I=0,w=x===!0?e:t,S=x===!0?1:-1;for(let H=1;H<=n;H++)d.push(0,m*S,0),u.push(0,S,0),f.push(.5,.5),g++;let P=g;for(let H=0;H<=n;H++){let V=H/n*l+o,Y=Math.cos(V),W=Math.sin(V);C.x=w*W,C.y=m*S,C.z=w*Y,d.push(C.x,C.y,C.z),u.push(0,S,0),T.x=Y*.5+.5,T.y=W*.5*S+.5,f.push(T.x,T.y),g++}for(let H=0;H<n;H++){let O=R+H,V=P+H;x===!0?h.push(V,V+1,O):h.push(V+1,V,O),I+=3}c.addGroup(p,I,x===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var oa=class s extends mt{constructor(e=.5,t=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/n,f=new A,g=new te;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<n;v++){let m=v*(i+1);for(let p=0;p<i;p++){let b=p+m,_=b,x=b+i+1,R=b+i+2,T=b+1;o.push(_,x,T),o.push(x,R,T)}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var en=class s extends mt{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new A,u=new A,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let b=[],_=p/i,x=0;p===0&&a===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){let T=R/t;d.x=-e*Math.cos(n+T*r)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(n+T*r)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(T+x,1-_),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let _=h[p][b+1],x=h[p][b],R=h[p+1][b],T=h[p+1][b+1];(p!==0||a>0)&&f.push(_,x,T),(p!==i-1||l<Math.PI)&&f.push(x,R,T)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var la=class s extends mt{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new A,d=new A,u=new A;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){let v=g/n*r,m=f/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){let v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,b=(n+1)*f+g;a.push(v,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var wn=class s extends mt{constructor(e=new ra(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new te,h=new A,d=[],u=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function v(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),b(),p()}function m(_){h=e.getPointAt(_/t,h);let x=a.normals[_],R=a.binormals[_];for(let T=0;T<=n;T++){let C=T/n*Math.PI*2,I=Math.sin(C),w=-Math.cos(C);l.x=w*x.x+I*R.x,l.y=w*x.y+I*R.y,l.z=w*x.z+I*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=t;_++)for(let x=1;x<=n;x++){let R=(n+1)*(_-1)+(x-1),T=(n+1)*_+(x-1),C=(n+1)*_+x,I=(n+1)*(_-1)+x;g.push(R,T,I),g.push(T,C,I)}}function b(){for(let _=0;_<=t;_++)for(let x=0;x<=n;x++)c.x=_/t,c.y=x/n,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Tl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ui=class extends Di{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wh,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Or(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function C0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ps=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Al=class extends ps{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:r=e,o=2*t-i;break;case Tc:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:a=e,l=2*i-t;break;case Tc:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(n-t),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,b=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,_=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+b*a[c+R]+_*a[l+R]+x*a[d+R];return r}},Cl=class extends ps{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Rl=class extends ps{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Or(t,this.TimeBufferType),this.values=Or(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Or(e.times,Array),values:Or(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Al(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wr:t=this.InterpolantFactoryMethodDiscrete;break;case Zo:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&C0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ia,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let v=t[d+g];if(v!==t[u+g]||v!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Zo;var En=class extends oi{constructor(e,t,i){super(e,t,i)}};En.prototype.ValueTypeName="bool";En.prototype.ValueBufferType=Array;En.prototype.DefaultInterpolation=Wr;En.prototype.InterpolantFactoryMethodLinear=void 0;En.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends oi{};Pl.prototype.ValueTypeName="color";var Il=class extends oi{};Il.prototype.ValueTypeName="number";var Dl=class extends ps{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)gi.slerpFlat(r,0,a,c-o,a,c,l);return r}},ca=class extends oi{InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Tn=class extends oi{constructor(e,t,i){super(e,t,i)}};Tn.prototype.ValueTypeName="string";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=Wr;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends oi{};Ll.prototype.ValueTypeName="vector";var Ul=class{constructor(e,t,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},R0=new Ul,Nl=class{constructor(e){this.manager=e!==void 0?e:R0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fl=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var ho=new ke,Th=new A,Ah=new A,Ol=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Th.setFromMatrixPosition(e.matrixWorld),t.position.copy(Th),Ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ah),t.updateMatrixWorld(),ho.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ho),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ch=new ke,Is=new A,uo=new A,Bl=class extends Ol{constructor(){super(new St(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Is.setFromMatrixPosition(e.matrixWorld),i.position.copy(Is),uo.copy(i.position),uo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(uo),i.updateMatrixWorld(),n.makeTranslation(-Is.x,-Is.y,-Is.z),Ch.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch)}},$s=class extends Fl{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Bl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};var ha=class extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ua=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Rh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Rh(){return performance.now()}var Kl="\\[\\]\\.:\\/",P0=new RegExp("["+Kl+"]","g"),Ql="[^"+Kl+"]",I0="[^"+Kl.replace("\\.","")+"]",D0=/((?:WC+[\/:])*)/.source.replace("WC",Ql),L0=/(WCOD+)?/.source.replace("WCOD",I0),U0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),N0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),F0=new RegExp("^"+D0+L0+U0+N0+"$"),O0=["material","materials","bones","map"],zl=class{constructor(e,t,i){let n=i||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ht=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(P0,"")}static parseTrackName(e){let t=F0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);O0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=zl;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q0=new Float32Array(1);var Ph=new ke,da=class{constructor(e,t,i=0,n=1/0){this.ray=new zs(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ph.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ph),this}intersectObject(e,t=!0,i=[]){return Hl(e,this,i,t),i.sort(Ih),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)Hl(e[n],this,i,t);return i.sort(Ih),i}};function Ih(s,e){return s.distance-e.distance}function Hl(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Hl(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ga={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var li=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},B0=new Vs(-1,1,1,-1,0,1),ec=class extends mt{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}},z0=new ec,gs=class{constructor(e){this._mesh=new Me(z0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,B0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var vs=class extends li{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Be?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=nn.clone(e.uniforms),this.material=new Be({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new gs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ys=class extends li{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},va=class extends li{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var xa=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new te);this._width=i.width,this._height=i.height,t=new xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Lt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vs(ga),this.copyPass.material.blending=mi,this.clock=new ua}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ys!==void 0&&(a instanceof Ys?i=!0:a instanceof va&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _a=class extends li{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ye}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}};var iu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var xs=class s extends li{constructor(e,t,i,n){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new te(e.x,e.y):new te(256,256),this.clearColor=new ye(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new xt(r,a,{type:Lt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new xt(r,a,{type:Lt});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new xt(r,a,{type:Lt});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=iu;this.highPassUniforms=nn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new te(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ga;this.copyUniforms=nn.clone(h.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Gr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ye,this.oldClearAlpha=1,this.basic=new Et,this.fsQuad=new gs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new te(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Be({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new te(.5,.5)},direction:{value:new te(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Be({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};xs.BlurDirectionX=new te(1,0);xs.BlurDirectionY=new te(0,1);var Js=class s extends Me{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new St;let i=this,n=t.color!==void 0?new ye(t.color):new ye(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Wt,d=new A,u=new A,f=new A,g=new ke,v=new A(0,0,-1),m=new Je,p=new A,b=new A,_=new Je,x=new ke,R=this.camera,T=new xt(r,a,{samples:c,type:Lt}),C=new Be({name:l.name!==void 0?l.name:"unspecified",uniforms:nn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=T.texture,C.uniforms.color.value=n,C.uniforms.textureMatrix.value=x,this.material=C,this.onBeforeRender=function(I,w,S){if(u.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(S.matrixWorld),g.extractRotation(i.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),p.subVectors(u,f),p.dot(d)>0)return;p.reflect(d).negate(),p.add(u),g.extractRotation(S.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),b.subVectors(u,v),b.reflect(d).negate(),b.add(u),R.position.copy(p),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(d),R.lookAt(b),R.far=S.far,R.updateMatrixWorld(),R.projectionMatrix.copy(S.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(R.projectionMatrix),x.multiply(R.matrixWorldInverse),x.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(d,u),h.applyMatrix4(R.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let P=R.projectionMatrix;_.x=(Math.sign(m.x)+P.elements[8])/P.elements[0],_.y=(Math.sign(m.y)+P.elements[9])/P.elements[5],_.z=-1,_.w=(1+P.elements[10])/P.elements[14],m.multiplyScalar(2/m.dot(_)),P.elements[2]=m.x,P.elements[6]=m.y,P.elements[10]=m.z+1-o,P.elements[14]=m.w,i.visible=!1;let H=I.getRenderTarget(),O=I.xr.enabled,V=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(T),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(w,R),I.xr.enabled=O,I.shadowMap.autoUpdate=V,I.setRenderTarget(H);let Y=S.viewport;Y!==void 0&&I.state.viewport(Y),i.visible=!0},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()}}};Js.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Zs=new A;function Kt(s,e,t,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),l=Math.PI/4;Zs.copy(e),Zs[i]=0,Zs.normalize();let c=.5*a/(a+o),h=1-Zs.angleTo(s)/l;return Math.sign(Zs[t])===1?h*c:o/(a+o)+c+c*(1-h)}var sn=class extends zt{constructor(e=1,t=1,i=1,n=2,r=.1){if(n=n*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,n,n,n),n===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new A,l=new A,c=new A(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,g=new A,v=.5/n;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),u[p+0]=Kt(g,l,"z","y",r,i),u[p+1]=1-Kt(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),u[p+0]=1-Kt(g,l,"z","y",r,i),u[p+1]=1-Kt(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),u[p+0]=1-Kt(g,l,"x","z",r,e),u[p+1]=Kt(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),u[p+0]=1-Kt(g,l,"x","z",r,e),u[p+1]=1-Kt(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),u[p+0]=1-Kt(g,l,"x","y",r,e),u[p+1]=1-Kt(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),u[p+0]=Kt(g,l,"x","y",r,e),u[p+1]=1-Kt(g,l,"y","x",r,t);break}}};var An=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}
`,nu=`
vec3 studio(vec3 r){
  vec3 c=mix(vec3(.012,.009,.006),vec3(.06,.042,.024),smoothstep(-.4,.9,r.y));
  float a=atan(r.x,r.z);
  c+=vec3(1.6,1.18,.66)*smoothstep(.17,.13,abs(a-.95))*smoothstep(-.55,-.35,r.y)*smoothstep(.85,.6,r.y);
  c+=vec3(.75,.62,.48)*smoothstep(.1,.07,abs(a+1.25))*smoothstep(-.6,-.4,r.y)*smoothstep(.9,.7,r.y);
  c+=vec3(1.1,.8,.42)*smoothstep(.75,.95,r.y);
  c+=vec3(.5,.3,.12)*smoothstep(.22,.0,abs(r.y+.05))*.35;
  return c;
}`,su=`
// p.x : largeur, p.y : hauteur (0 \xE0 la m\xE8che). Renvoie (enveloppe, coeur, halo).
vec3 flamme(vec2 p,float t,float H,float w,float tb,float sp,float fl,float ln,float s){
  float y=p.y/max(H,.02);
  float vac=1.+fl*(vn(vec2(t*7.,s))-.5)+.10*(vn(vec2(t*1.7,s+9.))-.5);
  y/=vac;
  float k=smoothstep(0.,.75,y);
  float x=p.x-ln*y*y*.55;
  x+=(fbm(vec2(p.x*1.9+s,y*1.7-t*sp))-.47)*tb*k*1.35;
  x+=sin(y*4.-t*sp*1.6+s)*tb*.12*k;
  float prof=pow(max(0.,1.-y),.72)*smoothstep(-.06,.26,y)*(1.+.25*smoothstep(.35,.08,y));
  float d=abs(x)/max(w*prof,.001);
  float env=(1.-smoothstep(.12,1.1,d))*step(0.,1.-y)*smoothstep(-.05,.03,y);
  float yc=clamp(y/.62,0.,2.);
  float pc=pow(max(0.,1.-yc),.8)*smoothstep(.02,.28,yc);
  float co=(1.-smoothstep(.0,1.,abs(x)/max(w*.62*pc,.001)))*smoothstep(1.,.8,yc);
  float r=length(vec2(p.x*.9,(p.y-H*.38)*.62));
  float ha=exp(-r*r*2.2/(.12+H*H*.5));
  return vec3(env,co,ha);
}
vec3 teinte(vec3 f,vec3 c0,vec3 c1,vec3 c2,float y){
  vec3 c=mix(c2,c1,smoothstep(.10,.80,f.x));
  c=mix(c,c0,f.y);
  c+=vec3(.05,.13,.5)*smoothstep(.16,.0,y)*f.x*.7;
  return c;
}`,tc=`
uniform vec2 uTaille; varying vec2 vP;
void main(){
  vP=vec2(position.x*uTaille.x,(position.y+.5)*uTaille.y-uTaille.y*.12);
  vec4 m=modelMatrix*vec4(0.,0.,0.,1.);
  vec3 dr=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));
  float ec=length(modelMatrix[0].xyz);
  vec3 w=m.xyz+dr*vP.x*ec+vec3(0.,1.,0.)*vP.y*ec;
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,ic=`
uniform float uT,uH,uW,uTb,uSp,uFl,uLn,uS,uA,uHalo; uniform vec3 c0,c1,c2; varying vec2 vP;
${An}${su}
void main(){
  vec3 f=flamme(vP,uT,uH,uW,uTb,uSp,uFl,uLn,uS);
  vec3 c=teinte(f,c0,c1,c2,vP.y/max(uH,.02))*f.x*(1.05+1.05*f.y);
  vec2 b=smoothstep(vec2(1.),vec2(.25),abs(vP-vec2(0.,1.14))/vec2(1.8,1.5)); c+=mix(c1,c2,.45)*f.z*uHalo*b.x*b.y;
  gl_FragColor=vec4(c*uA,1.);
}`,ru=`
attribute vec4 aP; attribute vec2 aI; varying vec2 vP; varying float vS,vA;
void main(){
  vec2 q=vec2(position.x*1.5,(position.y+.5)*1.9-.28); vP=q; vS=aP.w; vA=aI.x;
  vec3 dr=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));
  vec3 w=(modelMatrix*vec4(aP.xyz,1.)).xyz+dr*q.x*aI.y+vec3(0.,1.,0.)*q.y*aI.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,au=`
uniform float uT,uDim; varying vec2 vP; varying float vS,vA;
${An}${su}
void main(){
  if(vA<.004)discard;
  float n=min(1.,vA);
  vec3 f=flamme(vP,uT+vS*3.,.62*n,.155,.13,1.25,.06,0.,vS);
  vec3 c=teinte(f,vec3(1.,.86,.58),vec3(1.,.56,.17),vec3(.85,.21,.03),vP.y/.62)*f.x*(1.1+1.5*f.y);
  vec2 b=smoothstep(vec2(1.),vec2(.2),abs(vP-vec2(0.,.67))/vec2(.75,.95)); c+=vec3(1.,.50,.16)*f.z*.15*b.x*b.y;
  c*=n*(1.+max(0.,vA-1.)*1.6)*uDim;
  gl_FragColor=vec4(c,1.);
}`,ou=s=>`transformed.y+=sign(position.y)*(${s}-1.)*.5;`,lu=`
uniform float uH; varying vec3 vN,vV,vL; varying float vY;
void main(){vec3 p=position;p.y+=sign(position.y)*(uH-1.)*.5;vL=p;vY=p.y/uH+.5;
  vec4 w=modelMatrix*vec4(p,1.);vN=normalize(mat3(modelMatrix)*normal);vV=normalize(cameraPosition-w.xyz);
  gl_Position=projectionMatrix*viewMatrix*w;}`,cu=`
uniform float uT,uH,uFis,uA,uDim,uChaud; uniform vec3 uTe; varying vec3 vN,vV,vL; varying float vY;
${An}${nu}
vec2 h22(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
float fissures(vec2 p){vec2 n=floor(p),f=fract(p);float a=8.,b=8.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j);vec2 r=g+h22(n+g)-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}
  return sqrt(b)-sqrt(a);}
void main(){
  vec3 n=normalize(vN),v=normalize(vV); if(dot(n,v)<0.)n=-n;
  float fr=pow(max(0.,1.-max(0.,dot(n,v))),3.2);
  vec3 r=reflect(-v,n);
  vec3 c=studio(r)*(.05+fr*1.0);
  float bord=smoothstep(.72,1.,fr);
  c+=uTe*(fr*.22+bord*.30);
  c+=uTe*uChaud*exp(-(1.-vY)*3.4)*.38;
  float al=.04+fr*.5;
  if(uFis>.001){
    vec2 q=vL.xy*vec2(2.3,2.3)+vL.z*1.7+3.; float e=fissures(q);
    float port=smoothstep(uFis*1.9,uFis*1.9-.35,length(vL.xy-vec2(.1,.12))/1.25);
    float l=smoothstep(.05,.0,e)*port;
    c+=vec3(1.9,.16,.12)*l*(1.1+.5*sin(uT*9.+vL.y*5.)); al=max(al,l);
    c+=vec3(.5,.03,.02)*port*.25*uFis;
  }
  gl_FragColor=vec4(c*uDim,al*uA);
}`,hu=`
uniform float uNiv,uH,uT,uAg; varying vec3 vL,vV; varying float vH;
void main(){vec3 p=position; float haut=step(.499,position.y);
  float y=(p.y+.5)*uH*uNiv; 
  float o=sin(p.x*9.+uT*2.1)*.5+sin(p.z*11.-uT*1.7)*.5+sin((p.x+p.z)*17.+uT*3.3)*.35;
  y+=haut*o*(.008+uAg*.075)*smoothstep(0.,.08,uNiv);
  p.y=y-uH*.5; vL=p; vH=(p.y+uH*.5)/max(.001,uH*uNiv);
  vec4 w=modelMatrix*vec4(p,1.); vV=cameraPosition-w.xyz; gl_Position=projectionMatrix*viewMatrix*w;}`,uu=`
uniform float uT,uNiv,uAg,uEcl,uDim; varying vec3 vL,vV; varying float vH;
${An}${nu}
void main(){
  if(uNiv<.004)discard;
  vec3 n=normalize(cross(dFdx(vL),dFdy(vL)));
  float q=fbm(vL.xy*vec2(4.6,2.6)+vec2(vL.z*3.,-uT*(.20+uAg*.7)));
  float q2=fbm(vL.xy*vec2(9.,6.)+q*3.2+vec2(vL.z*2.,uT*.16));
  n=normalize(n+vec3(q-.45,q2-.45,0.)*.55);
  vec3 v=normalize(vV),r=reflect(-v,n);
  vec3 c=studio(r)*vec3(1.,.60,.22)*.95;
  c+=mix(vec3(.26,.082,.010),vec3(1.0,.36,.045),smoothstep(.30,.80,q2+q*.35))*(.55+uEcl*1.3);
  float haut=smoothstep(.94,1.,vH);
  c+=vec3(1.5,.74,.2)*haut*(.4+uAg*1.4);
  gl_FragColor=vec4(c*uDim,1.);
}`,du=`
uniform vec3 color; uniform sampler2D tDiffuse; uniform float uF,uDim,uT,uOnde,uOnA; uniform vec3 uHero,uTe; varying vec4 vUv; varying vec3 vW;
${An}
void main(){
  vec2 u=vUv.xy/vUv.w; float d=distance(vW,cameraPosition);
  float g=(vn(vW.xz*2.3)-.5)*.0035;
  vec3 s=vec3(0.); float k=0.;
  for(int i=0;i<7;i++){float f=float(i);float p=exp(-f*.42);s+=texture2D(tDiffuse,u+vec2(g*f*.6,-f*.0042*(1.+uF))).rgb*p;k+=p;}
  s/=k;
  vec3 v=normalize(cameraPosition-vW); float fr=mix(.42,.95,pow(1.-max(0.,v.y),2.4));
  float usure=.72+.4*fbm(vW.xz*.9);
  vec3 c=min(s,vec3(3.))*fr*usure*.8;
  float dh=length(vW.xz-uHero.xz);
  c+=uTe*.10*exp(-dh*dh*.16);
  if(uOnA>.001){float an=abs(dh-uOnde);c+=uTe*(smoothstep(.55,.0,an)*1.4+smoothstep(2.5,.0,an)*.18)*uOnA;}
  c+=vec3(.0035,.0026,.0017);
  float br=1.-exp(-d*d*.00060);
  c=mix(c,vec3(.0016,.0012,.0009),br);
  gl_FragColor=vec4(c*uDim,1.);
}`,fu=`
uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
void main(){vUv=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,pu={uniforms:{tDiffuse:{value:null},uT:{value:0},uAsp:{value:1},uFlash:{value:0},uCA:{value:0},uRad:{value:0},uGel:{value:0},uNoir:{value:0},uExp:{value:1},uGrain:{value:.035},uC:{value:[.5,.5]},uRouge:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
uniform sampler2D tDiffuse; uniform float uT,uAsp,uFlash,uCA,uRad,uGel,uNoir,uExp,uGrain,uRouge; uniform vec2 uC; varying vec2 vUv;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){
  vec2 d=vUv-uC; vec3 c; float j=h(vUv*731.+uT);
  if(uRad>.004){c=vec3(0.);for(int i=0;i<10;i++){float f=(float(i)+j)/10.;c+=texture2D(tDiffuse,uC+d*(1.-uRad*f*.42)).rgb;}c/=10.;}
  else c=texture2D(tDiffuse,vUv).rgb;
  if(uRad<=.004){float ca=uCA+.00035; vec2 o=d*dot(d,d)*ca*14.; c.r=texture2D(tDiffuse,vUv+o).r; c.b=texture2D(tDiffuse,vUv-o).b;}
  float l=dot(c,vec3(.3,.59,.11));
  c=mix(c,vec3(l)*vec3(.80,.90,1.06)*.72,uGel);
  c*=uExp; c+=vec3(1.7,.98,.36)*uFlash; c=mix(c,c*vec3(1.5,.30,.28)+vec3(.05,0.,0.),uRouge);
  float v=length(d*vec2(min(uAsp,1.25),1.)); c*=mix(1.,.30,smoothstep(.36,.98,v));
  l=dot(c,vec3(.3,.59,.11)); c=max(vec3(0.),mix(vec3(l),c,1.16)); c*=vec3(1.04,.955,.94); c=aces(c*.98); c=pow(c,vec3(1./2.2)); c=max(vec3(0.),(c-.018)*1.018);
  c+=(j-.5)*uGrain*(1.-l*.4); c*=1.-uNoir;
  gl_FragColor=vec4(c,1.);
}`},mu=`
attribute vec3 aV; attribute vec4 aD; attribute vec3 aC; uniform float uT,uPx; varying vec3 vC; varying float vA;
void main(){
  float a=uT-aD.x; float k=a/aD.y; vA=0.; vC=aC;
  if(k<0.||k>1.||aD.y<=0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;}
  float fr=1.6; vec3 p=position+aV*(1.-exp(-fr*a))/fr; p.y+=aD.w*a*a*.5; if(p.y<.015){p.y=.015-p.y*.25;}
  p.x+=sin(a*3.+position.x*40.)*.03*k; p.z+=cos(a*2.6+position.y*40.)*.03*k;
  vec4 m=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m;
  vA=pow(1.-k,1.3)*smoothstep(0.,.04,k); gl_PointSize=max(1.,aD.z*uPx/-m.z*(1.-.45*k));
}`,nc=`
varying vec3 vC; varying float vA;
void main(){vec2 q=gl_PointCoord-.5;float r=dot(q,q)*4.;if(r>1.)discard;float f=pow(1.-r,2.2);gl_FragColor=vec4(vC*f*vA,1.);}`,gu=`
attribute float aS; uniform float uT,uPx; uniform vec3 uCam; varying vec3 vC; varying float vA;
void main(){vec3 p=position; p.y+=uT*(.05+.05*fract(aS*7.)); p.x+=sin(uT*.23+aS*50.)*.6; p.z+=cos(uT*.19+aS*31.)*.6;
  vec3 b=vec3(16.,9.,16.); p=mod(p-uCam+b*.5,b)-b*.5+uCam; if(p.y<.02){p.y+=0.;}
  vec4 m=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; float d=-m.z;
  vA=smoothstep(.4,2.,d)*smoothstep(9.,4.,d)*(.35+.65*fract(aS*13.))*step(.02,p.y); vC=vec3(1.,.74,.40)*.55;
  gl_PointSize=(1.+2.4*fract(aS*3.))*uPx*.006/d*3.;}`;var it=A,Ut=(s,e,t)=>new ye(s,e,t),qt=(s,e,t)=>s+(e-s)*t,_s=(s,e,t)=>Math.min(t,Math.max(e,s)),De={io:s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,out:s=>1-Math.pow(1-s,3),in:s=>s*s*s,expo:s=>s>=1?1:1-Math.pow(2,-10*s),lin:s=>s,inout5:s=>s<.5?16*s**5:1-Math.pow(-2*s+2,5)/2,dos:s=>1+(1.4+1)*Math.pow(s-1,3)+1.4*Math.pow(s-1,2)},bt=60,Ye=s=>s*1.12+Math.floor(s/5)*.95,Cn=s=>1.05+s*.03,Pn=s=>.62+(s===""||s==null?2.5:s)*.46,xi={repos:{H:.55,W:.15,tb:.1,sp:1,fl:.05,ln:0,c:[[1,.86,.58],[1,.57,.17],[.85,.22,.03]],ec:0},serein:{H:.66,W:.17,tb:.07,sp:.8,fl:.02,ln:0,c:[[1,.88,.62],[1,.6,.19],[.88,.25,.04]],ec:0},ennui:{H:.34,W:.13,tb:.05,sp:.35,fl:.03,ln:0,c:[[.72,.69,.62],[.42,.35,.27],[.2,.14,.1]],ec:0},peur:{H:.52,W:.1,tb:.24,sp:3.2,fl:.45,ln:-.15,c:[[.86,.95,1],[.34,.6,1],[.08,.18,.75]],ec:0},FOMO:{H:.82,W:.14,tb:.3,sp:3.6,fl:.16,ln:1.15,c:[[1,.72,.84],[1,.2,.5],[.7,.03,.38]],ec:6},avidit\u00E9:{H:.92,W:.32,tb:.18,sp:1.5,fl:.06,ln:0,c:[[1,.84,.34],[1,.6,.05],[.75,.33,0]],ec:14},euphorie:{H:1.05,W:.26,tb:.28,sp:2.5,fl:.12,ln:0,c:[[1,1,1],[1,.88,.52],[1,.45,.42]],ec:40},espoir:{H:.74,W:.15,tb:.11,sp:1.1,fl:.04,ln:0,c:[[.96,1,.86],[.52,.92,.5],[.08,.45,.28]],ec:3},regret:{H:.44,W:.15,tb:.12,sp:.6,fl:.08,ln:-.25,c:[[.9,.82,1],[.55,.34,.88],[.2,.09,.44]],ec:0},col\u00E8re:{H:1,W:.3,tb:.46,sp:3.8,fl:.3,ln:0,c:[[1,.52,.16],[1,.1,.03],[.55,0,.02]],ec:26},soulagement:{H:.56,W:.19,tb:.07,sp:.55,fl:.02,ln:0,c:[[.9,1,.98],[.35,.86,.78],[.06,.42,.42]],ec:0}};function _u(s,e={}){let t=e.px||90,i=document.createElement("canvas"),n=i.getContext("2d"),r=t/15,a=`${e.st||""} ${e.w||500} 15px ${e.f||'"Archivo",sans-serif'}`;n.font=a;let o=String(s).split(`
`),l=Math.max(...o.map(h=>n.measureText(h).width))*r;i.width=Math.ceil(l+t*.7),i.height=Math.ceil(t*1.24*o.length+t*.2),n.scale(r,r),n.font=a,n.fillStyle=e.c||"#f6eedd",n.textBaseline="middle",n.textAlign="center",o.forEach((h,d)=>n.fillText(h,i.width/2/r,(t*.1+t*1.24*(d+.5))/r));let c=new qs(i);return c.anisotropy=4,c.generateMipmaps=!0,c.userData={r:i.width/i.height,l:o.length},c}function an(s,e,t){let i=_u(s,t),n=new na(new Ws({map:i,transparent:!0,depthTest:!1,depthWrite:!1,opacity:t&&t.op!=null?t.op:1,fog:!1}));return n.scale.set(e*i.userData.l*i.userData.r,e*i.userData.l,1),n.renderOrder=20,n}function Ks(s){for(;s.children.length;){let e=s.children[0];s.remove(e),e.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map.dispose(),t.material.dispose())})}}var ya=class{constructor(e,t={}){this.cv=e,this.tier=t.tier==null?2:t.tier,this.reduit=!!t.reduit;let i=this.r=new ea({canvas:e,antialias:!1,powerPreference:"high-performance"});i.outputColorSpace=tn,i.setClearColor(328707,1),this.s=new Gs,this.s.fog=new ta(460035,.024),this.cam=new St(34,1,.1,160),this.t=0,this.tps=1,this.tpsV=1,this.anims=[],this.vit=new it,this.dernPos=new it,this.u={t:{value:0},dim:{value:1},te:{value:Ut(1,.58,.19)},te2:{value:Ut(1,.58,.19)}},this.fl={...Rn(xi.repos),A:0,ech:1},this.flV=Rn(this.fl),this.h=0,this.hNote=3,this.H=2.9,this.HV=2.9,this.niv=0,this.nivV=0,this.ag=0,this.or=0,this.scelle=!1,this.dispo={x:0,y:0,w:1,h:1},this.dispoV={...this.dispo},this.plan={c:new it(0,2.6,0),az:0,el:.05,l:5,h:5,roll:0,derive:1},this.sec=0,this.trem=0,this.interactif=null,this.souris={x:0,y:0,vx:0,vy:0},this._env(),this._sol(),this._allee(),this._heros(),this._eclats(),this._poussiere(),this._cadran(),this._fourche(),this._banc(),this._trois(),this._grave(),this.planche=new vt,this.s.add(this.planche),this._post(),this.taille()}_env(){let e=new fs(this.r),t=new Gs,i=(n,r,a,o,l,c,h)=>{let d=new Me(new Ht(n,r),new Et({color:new ye(c).multiplyScalar(h),side:2}));d.position.set(a,o,l),d.lookAt(0,0,0),t.add(d)};t.add(new Me(new en(20,24,16),new Et({color:657156,side:1}))),i(3,11,8,1,6,16767392,5),i(1.6,10,-8,1,5,16770760,3),i(9,3,0,9,0,16764810,3),i(2,9,-7,0,-7,16751168,2.4),i(2,9,8,0,-7,16758888,1.6),this.s.environment=e.fromScene(t,.02).texture,this.s.environmentIntensity=.55,e.dispose(),this.lum=new $s(16752704,0,14,1.6),this.s.add(this.lum),this.lum2=new $s(16767392,10,22,1.8),this.s.add(this.lum2)}_sol(){let e=new Ht(260,120);this.ondeR=0,this.tier>0?(this.sol=new Js(e,{textureWidth:512,textureHeight:512,multisample:0,clipBias:.001,shader:{name:"Sol",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uF:{value:1},uDim:{value:1},uT:{value:0},uOnde:{value:0},uOnA:{value:0},uHero:{value:new it},uTe:{value:Ut(1,.62,.25)}},vertexShader:fu,fragmentShader:du}}),this.solU=this.sol.material.uniforms):(this.solU={uDim:{value:1},uT:{value:0},uOnde:{value:0},uOnA:{value:0},uHero:{value:new it},uTe:{value:Ut(1,.62,.25)}},this.sol=new Me(e,new Be({uniforms:this.solU,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform float uDim,uOnde,uOnA;uniform vec3 uHero,uTe;varying vec3 vW;void main(){float d=length(vW.xz-uHero.xz);vec3 c=vec3(.016,.0115,.007)+uTe*.13*exp(-d*d*.14);c+=uTe*smoothstep(.55,.0,abs(d-uOnde))*1.3*uOnA;gl_FragColor=vec4(c*uDim*exp(-d*.03),1.);}"}))),this.sol.rotation.x=-Math.PI/2,this.sol.position.set(30,0,0),this.s.add(this.sol)}_or(e={}){let t=this.u,i=new Ui({color:e.c||14395209,metalness:1,roughness:e.r||.27});return i.userData.x={uD:{value:1},uBrk:{value:0}},i.onBeforeCompile=n=>{Object.assign(n.uniforms,{uTe:e.inst?t.te2:t.te,uDim:t.dim,uD:i.userData.x.uD,uT:t.t,uHm:i.userData.x.uHm||{value:1}});let r=e.inst;n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+(r?"attribute vec3 aH;":"uniform float uHm;")+"varying float vYh;varying float vHh;varying float vLi;varying vec3 vLp;").replace("#include <begin_vertex>",`#include <begin_vertex>
float hh=${r?"aH.x":"uHm"};`+ou("hh")+`vHh=hh;vYh=transformed.y+hh*.5;vLp=transformed;vLi=${r?"aH.y":"1."};`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTe;uniform float uDim,uD,uT;varying float vYh;varying float vHh;varying float vLi;varying vec3 vLp;`+An).replace("#include <clipping_planes_fragment>","float seuil=uD*(vHh+.5)-.2+(fbm(vLp.xy*4.+vLp.z*3.)-.5)*.36; if(uD<.999&&vYh>seuil)discard;").replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness+(.5-fbm(vec2(vLp.x*26.,vLp.y*2.2)))*.22+(fbm(vLp.xy*3.+vLp.z)-.5)*.16;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          float dh=max(0.,vHh-vYh); totalEmissiveRadiance+=uTe*vLi*(exp(-dh*4.2)*.62+exp(-dh*1.25)*.085)*(.9+.1*sin(uT*7.+vHh*9.));
          if(uD<.999)totalEmissiveRadiance+=vec3(3.4,1.9,.7)*smoothstep(.13,.0,seuil-vYh);`).replace("#include <opaque_fragment>",`outgoingLight*=uDim;
#include <opaque_fragment>`)},i}_allee(){let e=new sn(.62,1,.62,3,.045),t=(r,a)=>{let o=r.clone();return o.setAttribute("aH",new Ki(new Float32Array(a*3),3)),o};this.corps=new Qi(t(e,bt),this._or({inst:1}),bt),this.corpsB=new Qi(t(e,bt),this._or({inst:1,c:4864548,r:.55}),bt),this.fant=new Qi(t(e,bt),new Be({transparent:!0,depthWrite:!1,blending:2,uniforms:{uDim:this.u.dim},vertexShader:"attribute vec3 aH;varying vec3 vN,vV;varying float vY;void main(){vec3 p=position;p.y+=sign(position.y)*(aH.x-1.)*.5;vY=p.y/aH.x+.5;vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);vN=normal;vV=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform float uDim;varying vec3 vN,vV;varying float vY;void main(){float f=pow(max(0.,1.-abs(dot(normalize(vN),normalize(vV)))),2.2);gl_FragColor=vec4(vec3(.55,.42,.26)*(f*.20+.006)*uDim,1.);}"}),bt);let i=new Sn(.022,.022,1,8);i.translate(0,.5,0),this.tiges=new Qi(i,new Ui({color:9071156,metalness:1,roughness:.35}),bt*2),[this.corps,this.corpsB,this.fant,this.tiges].forEach(r=>{r.frustumCulled=!1,r.count=0,this.s.add(r)});let n=new ha;n.index=new Ht(1,1).index,n.setAttribute("position",new Ht(1,1).getAttribute("position")),n.setAttribute("aP",new Ki(new Float32Array(bt*4),4)),n.setAttribute("aI",new Ki(new Float32Array(bt*2),2)),n.instanceCount=bt,this.flammes=new Me(n,new Be({uniforms:{uT:this.u.t,uDim:this.u.dim},vertexShader:ru,fragmentShader:au,transparent:!0,depthWrite:!1,blending:2})),this.flammes.frustumCulled=!1,this.flammes.renderOrder=5,this.s.add(this.flammes),this.allume=new Float32Array(bt),this.allumeV=new Float32Array(bt),this.sel=-1,this.semG=new vt,this.s.add(this.semG),this.courbe=null,this.uCrete={value:0}}setJours(e,t){this.jours=e,this.h=t;let i=new ke,n=0,r=0,a=0,o=0,l=this.flammes.geometry.attributes,c=[];this.lien=[];for(let h=0;h<bt;h++){let d=e[h]||{etat:"futur"},u=Ye(h),f=Cn(h),g=d.etat==="tenu"?Pn(d.note):d.etat==="incomplet"?.55:1.75,v=(m,p,b)=>{m.setMatrixAt(p,i.makeTranslation(u,f+g/2,0)),m.geometry.attributes.aH.setXYZ(p,g,b,0)};this.lien[h]={y0:f,H:g,etat:d.etat},h!==t&&(d.etat==="tenu"?(v(this.corps,n++,1),c.push(new it(u,f+g+.02,0))):d.etat==="incomplet"?v(this.corpsB,r++,0):d.etat==="futur"&&v(this.fant,a++,0),d.etat!=="futur"&&(this.tiges.setMatrixAt(o++,i.makeScale(1,f,1).setPosition(u,0,0)),d.etat!=="manque"&&this.tiges.setMatrixAt(o++,i.makeScale(1,.3,1).setPosition(u,f+g,0)))),l.aP.setXYZW(h,u,f+g+.26,0,h*7.31%10),this.allume[h]=h!==t&&d.etat==="tenu"?1:0}this.corps.count=n,this.corpsB.count=r,this.fant.count=a,this.tiges.count=o,[this.corps,this.corpsB,this.fant].forEach(h=>{h.instanceMatrix.needsUpdate=!0,h.geometry.attributes.aH.needsUpdate=!0}),this.tiges.instanceMatrix.needsUpdate=!0,l.aP.needsUpdate=!0,Ks(this.semG);for(let h=0;h<12;h++){let d=_u("S"+(h+1),{f:'"Bodoni Moda",serif',st:"italic",px:120,c:"#d9ad5f"}),u=new Me(new Ht(.62*d.userData.r,.62),new Et({map:d,transparent:!0,blending:2,depthWrite:!1,opacity:.5,fog:!0}));u.position.set((Ye(h*5)+Ye(h*5+4))/2,Cn(h*5+2)-.5,.5),this.semG.add(u)}if(this.courbe&&(this.s.remove(this.courbe),this.courbe.geometry.dispose(),this.courbe=null),t>=0&&e[t]&&e[t].etat==="tenu"&&(c.push(new it(Ye(t),Cn(t)+Pn(e[t].note)+.02,0)),c.sort((h,d)=>h.x-d.x)),c.length>1){let h=new Li(c.map(d=>new it(d.x,d.y+.82,.05)),!1,"catmullrom",.35);this.courbe=new Me(new wn(h,c.length*14,.017,6),new Be({uniforms:{uP:this.uCrete,uDim:this.u.dim},transparent:!0,blending:2,depthWrite:!1,vertexShader:"varying float vX;void main(){vX=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uP,uDim;varying float vX;void main(){if(vX>uP)discard;gl_FragColor=vec4(vec3(1.5,1.08,.55)*(.26+3.*smoothstep(.03,.0,uP-vX)*step(uP,.995))*uDim,1.);}"})),this.s.add(this.courbe)}t>=0?(this.hero.position.set(Ye(t),Cn(t),0),this.hero.visible=!0):this.hero.visible=!1,this.solU.uHero.value.set(Ye(Math.max(0,t)),0,0),this._majFlammes(!0)}_majFlammes(e){let t=this.flammes.geometry.attributes.aI;for(let i=0;i<bt;i++)this.allumeV[i]=e?this.allume[i]:qt(this.allumeV[i],this.allume[i],.12),t.setXY(i,this.allumeV[i]*(i===this.sel?1.5:1),i===this.sel?1.25:1);t.needsUpdate=!0}_heros(){let e=this.hero=new vt;this.s.add(e);let t=new sn(.62,1,.62,3,.045);this.vU={uT:this.u.t,uH:{value:2.9},uFis:{value:0},uA:{value:1},uDim:this.u.dim,uTe:this.u.te,uChaud:{value:0}};let i=o=>new Be({uniforms:this.vU,vertexShader:lu,fragmentShader:cu,transparent:!0,depthWrite:!1,side:o,blending:kl,blendSrc:Vl,blendDst:Os});this.verreA=new Me(t,i(1)),this.verreB=new Me(t,i(0)),this.verreA.renderOrder=2,this.verreB.renderOrder=4,this.lU={uT:this.u.t,uH:{value:2.8},uNiv:{value:0},uAg:{value:0},uEcl:{value:0},uDim:this.u.dim};let n=new zt(.53,1,.53,14,6,14);this.liq=new Me(n,new Be({uniforms:this.lU,vertexShader:hu,fragmentShader:uu})),this.liq.renderOrder=3,this.orM=this._or({}),this.orM.userData.x.uHm={value:2.9},this.massif=new Me(t.clone(),this.orM),this.massif.visible=!1;let r=new Ui({color:10846271,metalness:1,roughness:.3}),a=new Sn(.024,.024,1,10);a.translate(0,.5,0),this.tBas=new Me(a,r),this.tHaut=new Me(a,r),this.tHaut.scale.y=.3,this.fU={uT:{value:0},uTaille:{value:new te(3.6,3)},uH:{value:.5},uW:{value:.15},uTb:{value:.1},uSp:{value:1},uFl:{value:0},uLn:{value:0},uS:{value:2.3},uA:{value:0},uHalo:{value:.26},c0:{value:Ut(1,.93,.75)},c1:{value:Ut(1,.68,.25)},c2:{value:Ut(.9,.3,.06)}},this.flamme=new Me(new Ht(1,1),new Be({uniforms:this.fU,vertexShader:tc,fragmentShader:ic,transparent:!0,depthWrite:!1,blending:2})),this.flamme.frustumCulled=!1,this.flamme.renderOrder=6,e.add(this.verreA,this.liq,this.massif,this.verreB,this.tBas,this.tHaut,this.flamme)}_eclats(){let e=this.nE=this.tier>1?7e3:3500,t=new mt;this.iE=0,[["position",3],["aV",3],["aD",4],["aC",3]].forEach(([i,n])=>{let r=new wt(new Float32Array(e*n),n);r.setUsage(35048),t.setAttribute(i,r)}),this.eU={uT:this.u.t,uPx:{value:800}},this.ecl=new js(t,new Be({uniforms:this.eU,vertexShader:mu,fragmentShader:nc,transparent:!0,depthWrite:!1,blending:2})),this.ecl.frustumCulled=!1,this.ecl.renderOrder=7,this.s.add(this.ecl)}jaillir(e,t){let i=this.ecl.geometry.attributes;e=Math.round(e*(this.tier>1?1:.55));for(let n=0;n<e;n++){let r=this.iE=(this.iE+1)%this.nE,a=t(n/e,n);i.position.setXYZ(r,...a.p),i.aV.setXYZ(r,...a.v),i.aD.setXYZW(r,this.t+(a.d||0),a.vie||1.4,a.s||.03,a.g==null?-1:a.g),i.aC.setXYZ(r,...a.c||[1.6,1,.4])}for(let n in i)i[n].needsUpdate=!0}_poussiere(){let e=this.tier>1?900:420,t=new mt,i=new Float32Array(e*3),n=new Float32Array(e);for(let r=0;r<e;r++)i[r*3]=Math.random()*16,i[r*3+1]=Math.random()*9,i[r*3+2]=Math.random()*16,n[r]=Math.random();t.setAttribute("position",new wt(i,3)),t.setAttribute("aS",new wt(n,1)),this.pU={uT:this.u.t,uPx:{value:800},uCam:{value:new it}},this.pous=new js(t,new Be({uniforms:this.pU,vertexShader:gu,fragmentShader:nc,transparent:!0,depthWrite:!1,blending:2})),this.pous.frustumCulled=!1,this.s.add(this.pous)}_cadran(){let e=this.cadran=new vt,t=3;this.cadV=0,this.cadC=0,this.cU={uA:{value:0},uB:{value:0},uV:{value:0},uT:this.u.t,uAl:{value:0}};let i=new zt(.018,.02,1),n=new Qi(i,new Et({color:new ye(1,.74,.38),transparent:!0,opacity:0,blending:2,depthWrite:!1}),96),r=new ke,a=new gi,o=new it(0,1,0);for(let m=0;m<96;m++){let p=this.angle(m/4),b=m%24===0?.42:m%4===0?.24:.09,_=t+.16+b/2;r.compose(new it(Math.sin(p)*_,.02,Math.cos(p)*_),a.setFromAxisAngle(o,p),new it(m%24===0?1.8:1,1,b)),n.setMatrixAt(m,r)}this.cadT=n,e.add(n),this.cadL=[0,3,6,9,12,15,18,21].map(m=>{let p=an(m+" h",.34,{f:'"Bodoni Moda",serif',op:0,c:m%6?"#b9ae98":"#f6eedd"}),b=this.angle(m);return p.position.set(Math.sin(b)*(t+1.02),.2,Math.cos(b)*(t+1.02)),e.add(p),p});let l="uniform float uA,uB,uV,uT,uAl;varying vec2 vUv;varying vec3 vL;float H(){float a=atan(vL.x,vL.z);return mod(12.-a/6.2831853*24.,24.);}",c="varying vec2 vUv;varying vec3 vL;void main(){vUv=uv;vL=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",h=new oa(t-.05,t+.05,256,1);h.rotateX(-Math.PI/2);let d=this.cadA=new Me(h,new Be({uniforms:this.cU,vertexShader:c,transparent:!0,depthWrite:!1,blending:2,side:2,fragmentShader:l+"void main(){float h=H();float l=mod(uB-uA,24.);float i=step(mod(h-uA,24.),l)*step(.01,l);vec3 c=mix(vec3(.16,.115,.06),vec3(2.2,1.45,.62),i);gl_FragColor=vec4(c*uV,1.);}"})),u=new Sn(t,t,1.5,256,1,!0);u.translate(0,.75,0);let f=new Me(u,new Be({uniforms:this.cU,vertexShader:c,transparent:!0,depthWrite:!1,blending:2,side:2,fragmentShader:l+"void main(){float h=H();float l=mod(uB-uA,24.);float d=mod(h-uA,24.);float i=step(d,l)*step(.01,l);float k=pow(max(0.,1.-vUv.y),2.4);float b=smoothstep(.22,.0,min(d,l-d));gl_FragColor=vec4((vec3(.85,.52,.20)*k*.55+vec3(1.4,.95,.45)*b*pow(max(0.,1.-vUv.y),1.3))*i*uV,1.);}"})),g=new en(.13,20,14),v=new Et({color:new ye(2.2,1.6,.85),transparent:!0,opacity:0});this.cadP=[new Me(g,v),new Me(g,v)],d.position.y=.02,d.renderOrder=3,f.renderOrder=3,e.add(d,f,...this.cadP),this.cadF=new vt,e.add(this.cadF),e.visible=!1,this.s.add(e),this.cadR=t}angle(e){return(12-e)/24*Math.PI*2}reglerCadran(e,t,i=[]){this.cU.uA.value=e??0,this.cU.uB.value=t??e??0,[e,t].forEach((r,a)=>{let o=this.cadP[a];if(o.visible=r!=null,r!=null){let l=this.angle(r);o.position.set(Math.sin(l)*this.cadR,.12,Math.cos(l)*this.cadR)}});let n=JSON.stringify([i,e,t]);n!==this.cadK&&(this.cadK=n,Ks(this.cadF),i.forEach(r=>{let a=this.angle(r.h),o=r.dedans,l=this.cadR,c=new Me(new Sn(.035,.035,1,10,1,!0).translate(0,.5,0),new Be({uniforms:{uV:this.cU.uV,uT:this.u.t,uK:{value:o?1:.55}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:"varying float vY;void main(){vY=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uV,uT,uK;varying float vY;void main(){gl_FragColor=vec4(vec3(2.6,.32,.18)*pow(max(0.,1.-vY),1.4)*uK*(.8+.2*sin(uT*8.))*uV,1.);}"}));c.position.set(Math.sin(a)*l,0,Math.cos(a)*l),c.scale.y=o?3.1:2.1;let h=an(r.t,.3,{c:o?"#ff9a8a":"#e6b8a8",w:600});h.position.set(Math.sin(a)*l,o?3.2:2.25,Math.cos(a)*l),this.cadF.add(c,h)}))}heureSous(e,t){let i=new te(e/this.lw*2-1,1-t/this.lh*2),n=new da;n.setFromCamera(i,this.cam);let r=new it;if(!n.ray.intersectPlane(new Wt(new it(0,1,0),0),r))return null;r.sub(this.cadran.position);let a=Math.hypot(r.x,r.z),o=12-Math.atan2(r.x,r.z)/(Math.PI*2)*24;return o=(Math.round(o*4)/4%24+24)%24,{h:o,d:Math.abs(a-this.cadR)}}_ruban(e,t,i){let n=new Li(e,!1,"catmullrom",.3),r=new Me(new wn(n,e.length*12,t,8),new Be({uniforms:i,transparent:!0,depthWrite:!1,blending:2,vertexShader:"varying float vX;void main(){vX=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uP,uK,uT;uniform vec3 uC;varying float vX;void main(){if(vX>uP)discard;float t=smoothstep(.06,.0,uP-vX)*step(uP,.99);float w=pow(.5+.5*sin(vX*26.-uT*4.),12.);gl_FragColor=vec4(uC*(uK*(.65+w*1.1)+t*3.),1.);}"}));return r.userData.fin=e[e.length-1],r}_fourche(){let e=this.four=new vt;e.visible=!1,this.s.add(e),this.fouU={base:{uP:{value:0},uK:{value:.8},uT:this.u.t,uC:{value:Ut(.95,.86,.7)}},A:{uP:{value:0},uK:{value:.16},uT:this.u.t,uC:{value:Ut(1.5,.95,.36)}},B:{uP:{value:0},uK:{value:.16},uT:this.u.t,uC:{value:Ut(.55,.72,1.1)}}}}reglerFourche(e,t){Ks(this.four);let i=7+e*13,n=()=>(i=i*16807%2147483647)/2147483647,r=1.35,a=[],o=-.7+n()*.4;for(let f=0;f<=13;f++)a.push(new it(-4.6+f*.33,r+o,.62)),o+=(n()-.42)*.52,o=_s(o,-1,.9);let l=a[a.length-1];a.push(new it(0,r+o*.3,.62));let c=a[a.length-1],h=(f,g)=>{let v=[c.clone()],m=0;for(let p=1;p<=8;p++)m+=f*(.2+n()*.16)-(p%3===0?f*.2:0),v.push(new it(p*.4*g,c.y+m,.62));return v};this.four.add(this._ruban(a,.02,this.fouU.base));let d=this._ruban(h(1,1),.034,this.fouU.A),u=this._ruban(h(-1,1),.034,this.fouU.B);if(this.four.add(d,u),this.fouL=[["A",d,"#ebd39a"],["B",u,"#b9cdf6"]].map(([f,g,v])=>{let m=an(f,.5,{f:'"Bodoni Moda",serif',st:"italic",c:v,op:0,w:600});return m.position.copy(g.userData.fin).add(new it(.3,0,0)),this.four.add(m),m}),t){let f=an(t,.5,{f:'"Bodoni Moda",serif',c:"#f6eedd",w:600});f.position.set(3,r+.02,.5),this.four.add(f)}this.four.position.set(Ye(this.h),Cn(this.h),0)}_banc(){let e=this.banc=new vt;e.visible=!1,this.s.add(e),this.bV={e:0,s:.9,o:0,sens:1,vis:0,res:null,rv:0},this.bC={...this.bV};let t=n=>new Be({uniforms:{uC:{value:n},uV:{value:0},uT:this.u.t,uR:{value:1}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 uC;uniform float uV,uT,uR;varying vec2 vUv;void main(){vec2 e=min(vUv,1.-vUv)*vec2(4.6,uR);float b=smoothstep(.035,.0,min(e.x,e.y));float s=.5+.5*sin((vUv.x*4.6+vUv.y*uR)*9.-uT*1.2);gl_FragColor=vec4(uC*(.085+.05*s*s+b*1.25)*uV,1.);}"}),i=()=>new zt(4.6,1,.5).translate(2.3,.5,0);this.bStop=new Me(i(),t(Ut(1.25,.13,.12))),this.bObj=new Me(i(),t(Ut(1.15,.76,.28))),this.bLig=new Me(new zt(5.6,.022,.54).translate(2.1,0,0),new Et({color:new ye(1.5,1.4,1.2),transparent:!0,opacity:0,blending:2,depthWrite:!1})),this.com=new Me(new en(.085,18,12),new Et({color:new ye(3,2.5,1.7)})),this.com.visible=!1,this.bLab=new vt,e.add(this.bStop,this.bObj,this.bLig,this.com,this.bLab),this.tr=[],this.trait=new Me(new mt,new Et)}reglerBanc(e){let t=(n,r,a,o)=>{let l=this.bLab.children.find(c=>c.userData.k===o);(!l||l.userData.t!==n)&&(l&&(this.bLab.remove(l),l.material.map.dispose(),l.material.dispose()),l=an(n,.3,{c:r,w:600}),l.userData={k:o,t:n},this.bLab.add(l)),l.userData.y=a};Object.assign(this.bC,e);let i=_s(this.bC.rv||0,0,6);if(t(this.bC.libS||"STOP \xB7 1 R","#ff9aa2",-1.12,"s"),i)t("OBJECTIF \xB7 "+String(Math.round(i*100)/100).replace(".",",")+" R","#ebd39a",i*.72+.24,"o");else{let n=this.bLab.children.find(r=>r.userData.k==="o");n&&this.bLab.remove(n)}t("ENTR\xC9E","#f6eedd",0,"e"),this.banc.position.set(Ye(this.h)+.12,Cn(this.h)+(this.bC.sens>0?1.15:1.75),0)}tirer(e){let t=this.bC.sens,i=_s(e,-2.4,6)*.72*t,n=1.5;this.com.visible=!0;let r=[],a=16,o=3+Math.abs(e*100|0),l=()=>(o=o*16807%2147483647)/2147483647-.5;for(let d=0;d<=a;d++){let u=d/a;r.push(new it(.1+u*4.2,i*De.io(u)+l()*.5*Math.sin(u*Math.PI),.3))}this.traj&&(this.banc.remove(this.traj),this.traj.geometry.dispose(),this.traj.material.dispose());let c={uP:{value:0},uK:{value:.9},uT:this.u.t,uC:{value:e>0?Ut(1.6,1.1,.45):e<0?Ut(1.5,.3,.25):Ut(1,.95,.85)}};this.traj=this._ruban(r,.028,c),this.banc.add(this.traj);let h=new Li(r,!1,"catmullrom",.3);return rn(this,"tir"),this.anim(n,d=>{c.uP.value=d,h.getPoint(d,this.com.position)},De.io,0,"tir").then(()=>{let d=this.com.getWorldPosition(new it),u=e>0?[2,1.3,.5]:e<0?[2,.3,.2]:[1.4,1.3,1.1];this.jaillir(150,()=>{let f=Math.random()*6.28,g=Math.random()*3-1.2,v=Math.random()*2.6;return{p:[d.x,d.y,d.z],v:[Math.cos(f)*v,g,Math.sin(f)*v],vie:.5+Math.random(),s:.035,g:-2,c:u}})})}_trois(){let e=this.trois=new vt;e.visible=!1,this.s.add(e),this.f3=[0,1,2].map(t=>{let i={};for(let c in this.fU){let h=this.fU[c].value;i[c]={value:h&&h.clone?h.clone():h}}i.uS.value=3+t*4,i.uT=this.fU.uT,i.uHalo.value=.16;let n=new Me(this.flamme.geometry,new Be({uniforms:i,vertexShader:tc,fragmentShader:ic,transparent:!0,depthWrite:!1,blending:2}));n.frustumCulled=!1,n.renderOrder=6;let r=new vt,a=new Me(this.hero.children[4].geometry,new Ui({color:10846271,metalness:1,roughness:.3}));a.scale.y=1,a.scale.x=a.scale.z=1.2;let o=new Me(new sn(.42,.62,.42,3,.035),this._or({}));o.position.y=1.2,r.add(a,o,n),n.position.y=1.72,n.scale.setScalar(1.45),r.position.set((t-1)*1.55,0,0),e.add(r);let l=an(["avant","pendant","apr\xE8s"][t],.26,{f:'"Bodoni Moda",serif',st:"italic",c:"#ebd39a"});return l.position.set((t-1)*1.55,.52,.4),e.add(l),{u:i,f:{...Rn(xi.repos),A:0},v:{...Rn(xi.repos),A:0},m:n}})}troisFlammes(e,t,i){let n=this.f3[e];n.f={...Rn(xi[t]||xi.repos),...xu(t,i),A:t?1:0}}_grave(){this.gU={uM:{value:null},uA:{value:0}},this.grave=new Me(new Ht(.5,1),new Be({uniforms:this.gU,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D uM;uniform float uA;varying vec2 vUv;void main(){vec4 t=texture2D(uM,vUv);gl_FragColor=vec4(mix(vec3(.035,.012,.002),vec3(2.3,1.8,1.05),t.r),t.a*uA);}"})),this.grave.position.z=.322,this.grave.renderOrder=8,this.grave.visible=!1,this.hero.add(this.grave)}graver(e,t){let i=document.createElement("canvas");i.width=512,i.height=1536;let n=i.getContext("2d"),r=74,a,o=()=>{n.setTransform(r/17,0,0,r/17,0,0),n.font='italic 600 17px "Bodoni Moda",serif',a=[];let m="";e.split(/\s+/).forEach(p=>{let b=m?m+" "+p:p;n.measureText(b).width*r/17>452&&m?(a.push(m),m=p):m=b}),m&&a.push(m)};do if(o(),a.length*r*1.25>1240)r-=4;else break;while(r>26);n.textAlign="center",n.textBaseline="middle";let l=768-(a.length-1)*r*.62,c=()=>a.forEach((m,p)=>n.fillText(m,256*17/r,(l+p*r*1.24)*17/r));n.fillStyle="#000",n.shadowColor="#000",n.shadowBlur=22,c(),c(),c(),n.shadowBlur=0,n.shadowColor="transparent",n.fillStyle="#fff",c(),this.gU.uM.value&&this.gU.uM.value.dispose();let h=new qs(i);h.anisotropy=8,this.gU.uM.value=h,this.gU.uA.value=0,this.grave.visible=!0,this.grave.scale.y=1.5;let d=n.getImageData(0,0,512,1536).data,u=[];for(let m=0;m<9e4&&u.length<2600;m++){let p=Math.random()*512|0,b=Math.random()*1536|0;d[(b*512+p)*4]>120&&u.push([p/512-.5,.5-b/1536])}if(!t||this.reduit)return this.anim(.6,m=>{this.gU.uA.value=m}),Promise.resolve();let f=this.hero,g=this.H*.5,v=(m,p)=>{let b=new it((t.x+m*t.w)/this.lw*2-1,1-(t.y+p*t.h)/this.lh*2,.5).unproject(this.cam).sub(this.cam.position).normalize();return this.cam.position.clone().addScaledVector(b,3.4)};return this.jaillir(u.length,(m,p)=>{let b=v(Math.random(),Math.random()),_=new it(f.position.x+u[p][0]*.5,f.position.y+g+u[p][1]*1.5,.33),x=1.5+Math.random()*.7,R=Math.random()*.45,T=(1-Math.exp(-1.6*x))/1.6,C=_.clone().sub(b).multiplyScalar(1/T);return{p:[b.x,b.y,b.z],v:[C.x,C.y,C.z],vie:x,d:R,s:.016,g:0,c:[2.4,1.5,.62]}}),this.anim(1.5,m=>{this.gU.uA.value=m},De.in,1)}_post(){let e=new xt(4,4,{type:Lt,samples:this.tier>1?4:this.tier>0?2:0});this.co=new xa(this.r,e),this.co.addPass(new _a(this.s,this.cam)),this.bloom=new xs(new te(4,4),.62,.78,.82),this.co.addPass(this.bloom),this.fin=new vs(pu),this.co.addPass(this.fin),this.f=this.fin.uniforms}taille(){let e=this.lw=this.cv.clientWidth||innerWidth,t=this.lh=this.cv.clientHeight||innerHeight,i=this.dpr=Math.min(window.devicePixelRatio||1,this.tier>1?1.75:this.tier>0?1.5:1)*(this.qual||1);this.r.setPixelRatio(i),this.r.setSize(e,t,!1),this.co.setPixelRatio(i),this.co.setSize(e,t),this.bloom.setSize(e*i*.5,t*i*.5),this.cam.aspect=e/t,this.eU.uPx.value=this.pU.uPx.value=t*i/(2*Math.tan(this.cam.fov*Math.PI/360)),this.f.uAsp.value=e/t,this.sol.getRenderTarget&&this.sol.getRenderTarget().setSize(Math.round(e*i*.5),Math.round(t*i*.5))}anim(e,t,i=De.io,n=0,r){return new Promise(a=>{this.anims.push({d:Math.max(.001,e),f:t,e:i,t:-n,ok:a,cle:r}),n<=0&&t(i(0))})}attendre(e){return this.anim(e,()=>{},De.lin)}finir(){this.anims.splice(0).forEach(e=>{e.f(e.e(1)),e.ok()})}couper(e){rn(this,e)}distance(e){let t=this.cam.fov*Math.PI/360,i=this.dispo,n=Math.atan(Math.tan(t)*this.cam.aspect);return Math.max(e.l/(2*Math.tan(n)*i.w),e.h/(2*Math.tan(t)*i.h))}poser(e,t=1.6,i=De.io,n="cam"){let r={...this.plan,c:this.plan.c.clone(),dist:this.plan.dist||this.distance(this.plan)},a={az:0,el:.06,l:5,h:5,roll:0,derive:1,...e};a.c=new it(...e.c||[0,1.5,0]),e.abs||a.c.add(new it(Ye(Math.max(0,this.h)),Cn(Math.max(0,this.h)),0)),a.dist=e.dist||this.distance(a),this.cible=a,rn(this,n);let o=l=>{let c=this.plan;c.c.lerpVectors(r.c,a.c,l),["az","el","roll","derive"].forEach(h=>{c[h]=qt(r[h],a[h],l)}),c.dist=Math.exp(qt(Math.log(r.dist),Math.log(a.dist),l)),c.l=a.l,c.h=a.h};return t<=0?(o(1),Promise.resolve()):this.anim(t,o,i,0,n)}cadrer(e){if(this.dispo=e,this.cible){let t=this.cible,i=this.distance(t);if(Math.abs(i-t.dist)>.02&&!t.fixe){t.dist=i;let n=this.plan.dist;rn(this,"dist"),this.anim(.8,r=>{this.plan.dist=qt(n,i,r)},De.io,0,"dist")}}}secousse(e){this.reduit||(this.trem=Math.max(this.trem,e))}eclair(e,t=.6){this.reduit&&(e*=.3),this.anim(t,i=>{this.f.uFlash.value=e*(1-i)},De.out,0,"flash")}onde(e=1,t=2.2){this.anim(t,i=>{this.solU.uOnde.value=.4+i*17,this.solU.uOnA.value=e*(1-i)*(1-i)},De.out,0,"onde")}goutte(){this.ag=Math.min(1,this.ag+.55),this.ecl2=1;let e=this.hero.position;this.jaillir(26,()=>{let t=Math.random()*6.28,i=.1+Math.random()*.22;return{p:[e.x+Math.cos(t)*.12,e.y+this.nivV*this.H+.05,Math.sin(t)*.12],v:[Math.cos(t)*i,.5+Math.random()*1.1,Math.sin(t)*i],vie:.5+Math.random()*.5,s:.018,g:-4,c:[2,1.3,.5]}})}emotion(e,t){let i=this.fl.ech;this.fl={...Rn(xi[e]||xi.repos),...xu(e,t),ech:i,A:e===null?0:1}}geler(e){this.tps=e?0:1;let t=this.f.uGel.value;rn(this,"gel"),this.anim(e?.5:.6,i=>{this.f.uGel.value=e?i:t*(1-i)},De.io,0,"gel"),e?this.anim(.9,i=>{this.f.uGel.value=1-i},De.io,.95,"gel2"):rn(this,"gel2")}noir(e,t=.6){let i=this.f.uNoir.value;return rn(this,"noir"),this.anim(t,n=>{this.f.uNoir.value=qt(i,e,n)},De.io,0,"noir")}dimmer(e,t=1){let i=this.u.dim.value;return rn(this,"dim"),this.anim(t,n=>{this.u.dim.value=qt(i,e,n)},De.io,0,"dim")}montrer(e,t){let i={cadran:this.cadran,four:this.four,banc:this.banc,trois:this.trois};for(let n in i){let r=n===e&&t!==!1;r&&(i[n].visible=!0),i[n].userData.on=r}e==="cadran"&&this.cadran.position.set(Ye(this.h),0,0),e==="trois"&&this.trois.position.set(Ye(this.h)-0,0,2.6),this.dimmer(e==="trois"&&t!==!1?.3:1,.9)}charge(e){this.nivC=e,this.f.uCA.value=e*.02,this.vU.uChaud.value=e*2.6,this.trem=Math.max(this.trem,e*.03)}sceller(e){this.scelle=!0,this.hNote=e;let t=this.hero.position,i=Pn(e);return this.H=i,this.eclair(1,1),this.onde(1.6,2.6),this.secousse(.16),this.f.uCA.value=.06,this.anim(1.4,n=>{this.f.uCA.value=.06*(1-n),this.f.uRad.value=this.reduit?0:.55*(1-n)}),this.jaillir(3600,()=>{let n=Math.random()*6.28,r=Math.random(),a=1.2+Math.random()*6.5,o=Math.random()*5-.4;return{p:[t.x+Math.cos(n)*.32,t.y+r*i,Math.sin(n)*.32],v:[Math.cos(n)*a,o,Math.sin(n)*a],vie:1.2+Math.random()*2.6,s:.02+Math.random()*.035,g:-1.7,c:Math.random()<.2?[3,2.6,2]:[2.2,1.25,.42]}}),this.massif.visible=!0,this.orM.userData.x.uD.value=0,this.vU.uFis.value=0,this.fl={...Rn(xi.serein),H:.74,W:.2,A:1,ech:1},this.anim(1.5,n=>{this.orM.userData.x.uD.value=n,this.vU.uA.value=1-n,this.lU.uNiv.value=this.nivV},De.out,.12).then(()=>{this.orM.userData.x.uD.value=1,this.liq.visible=this.verreA.visible=this.verreB.visible=!1})}descellerPourEdition(e){let t=!!e;this.scelle=t,this.massif.visible=t,this.orM.userData.x.uD.value=1,this.vU.uA.value=1,this.liq.visible=this.verreA.visible=this.verreB.visible=!t,this.nivC=0,this.vU.uChaud.value=0,this.vU.uFis.value=0}fissurer(e,t=.9){let i=this.vU.uFis.value;return this.anim(t,n=>{this.vU.uFis.value=qt(i,e,n)},De.out,0,"fis")}avance(e){e=Math.min(e,.1),this.t+=e,this.u.t.value=this.t,this.tpsV=qt(this.tpsV,this.tps,1-Math.exp(-e*6)),this.fU.uT.value+=e*this.tpsV;let t=(_,x,R)=>qt(_,x,1-Math.exp(-e*R));for(let _ of this.anims.slice()){if(_.t+=e,_.t<0)continue;let x=Math.min(1,_.t/_.d);if(_.f(_.e(x)),x>=1){let R=this.anims.indexOf(_);R>=0&&this.anims.splice(R,1),_.ok()}}this.HV=t(this.HV,this.H,7),this.nivV=t(this.nivV,Math.max(this.niv,this.nivC?qt(this.niv,1,this.nivC):0),2.2),this.ag=t(this.ag,this.nivC?.5+this.nivC:0,1.6),this.ecl2=t(this.ecl2||0,this.nivC||0,2);let i=this.HV,n=this.hero.position;this.vU.uH.value=i,this.lU.uH.value=i-.07,this.lU.uNiv.value=this.nivV,this.lU.uAg.value=this.ag*this.tpsV,this.lU.uEcl.value=.12+this.ecl2*1.1,this.orM.userData.x.uHm.value=i,[this.verreA,this.verreB,this.liq,this.massif].forEach(_=>{_.position.y=i/2}),this.grave.position.y=i/2,this.tBas.scale.y=n.y,this.tBas.position.y=-n.y,this.tHaut.position.y=i,this.flamme.position.y=i+.25;let r=this.flV,a=this.fl;["H","W","tb","sp","fl","ln","A","ech"].forEach(_=>{r[_]=t(r[_],a[_],3.2)});for(let _=0;_<3;_++)for(let x=0;x<3;x++)r.c[_][x]=t(r.c[_][x],a.c[_][x],3.2);let o=(_,x)=>{_.uH.value=x.H,_.uW.value=x.W,_.uTb.value=x.tb,_.uSp.value=x.sp,_.uFl.value=x.fl,_.uLn.value=x.ln,_.uA.value=x.A*(_===this.fU?this.u.dim.value:1),_.c0.value.setRGB(...x.c[0]),_.c1.value.setRGB(...x.c[1]),_.c2.value.setRGB(...x.c[2])};o(this.fU,r),this.flamme.scale.setScalar(Math.max(.01,r.ech)),this.u.te.value.setRGB(qt(.02,r.c[1][0],r.A),qt(.014,r.c[1][1],r.A),qt(.008,r.c[1][2],r.A)),this.u.te2.value.setRGB(1,.58,.19).lerp(this.u.te.value,.28*r.A);let l=.86+.14*Math.sin(this.fU.uT.value*9)*Math.sin(this.fU.uT.value*5.3);this.lum.color.setRGB(...r.c[1]),this.lum.position.set(n.x,n.y+i+.8,2.1),this.lum.intensity=r.A*(3+6*r.H)*l*this.u.dim.value*r.ech,this.solU.uTe.value.setRGB(...r.c[1]).multiplyScalar(r.A*l*.9+.06),a.ec&&r.A>.5&&this.tpsV>.5&&Math.random()<e*a.ec&&this.jaillir(3,()=>({p:[n.x+(Math.random()-.5)*.2*r.ech,n.y+i+.4*r.ech,(Math.random()-.5)*.2],v:[(Math.random()-.5)*1.1+r.ln,1.3+Math.random()*1.6,(Math.random()-.5)*.8],vie:.8+Math.random()*1.2,s:.02,g:.3,c:r.c[1].map(_=>_*2)})),this.f3.forEach(_=>{["H","W","tb","sp","fl","ln","A"].forEach(x=>{_.v[x]=t(_.v[x],_.f[x],3.5)});for(let x=0;x<3;x++)for(let R=0;R<3;R++)_.v.c[x][R]=t(_.v.c[x][R],_.f.c[x][R],3.5);o(_.u,_.v)});let c=(_,x)=>{let R=_.userData.on?1:0;_.userData.v=t(_.userData.v||0,R,4.5),!R&&_.userData.v<.01&&(_.visible=!1),x&&x(_.userData.v)};c(this.cadran,_=>{this.cU.uV.value=_,this.cadT.material.opacity=_*.85,this.cadL.forEach(x=>{x.material.opacity=_*.95}),this.cadP[0].material.opacity=_,this.cadF.children.forEach(x=>{x.isSprite&&(x.material.opacity=_)})}),c(this.four,_=>{let x=this.fouU;this.four.userData.on&&(x.base.uP.value=Math.min(1,x.base.uP.value+e*.9),x.base.uP.value>.97&&(x.A.uP.value=Math.min(1,x.A.uP.value+e*1.1),x.B.uP.value=Math.min(1,x.B.uP.value+e*1.1))),x.A.uK.value=t(x.A.uK.value,(this.kA||0)*1.1+.16,4),x.B.uK.value=t(x.B.uK.value,(this.kB||0)*1+.16,4),this.fouL&&this.fouL.forEach((R,T)=>{R.material.opacity=_*vu(x[T?"B":"A"].uP.value)*(.4+.6*((T?this.kB:this.kA)||0))})}),c(this.banc,_=>{let x=this.bV,R=this.bC;x.sens=t(x.sens,R.sens,5),x.rv=t(x.rv,_s(R.rv||0,0,6),5),x.al=t(x.al||0,R.alerte?1:0,5);let T=x.sens;this.bStop.scale.y=-.72*T||.001,this.bObj.scale.y=Math.max(.001,x.rv*.72)*T||.001,this.bStop.material.uniforms.uV.value=_*(1+x.al*(1.3+Math.sin(this.t*9))),this.bObj.material.uniforms.uV.value=_*vu(x.rv*3),this.bStop.material.uniforms.uR.value=.72,this.bObj.material.uniforms.uR.value=Math.max(.05,x.rv*.72),this.bLig.material.opacity=_,this.bLab.children.forEach(C=>{C.position.set(C.userData.k==="e"?-1.05:3.4,C.userData.y*(C.userData.k==="e"?1:T)+(C.userData.k==="s"?T*.42:0),.4),C.material.opacity=_})}),c(this.trois),this.planche.userData.maj&&this.planche.userData.maj(e),this._majFlammes(),this.solU.uT&&(this.solU.uT.value=this.t),this.solU.uDim.value=this.u.dim.value;let h=this.dispoV,d=this.dispo;["x","y"].forEach(_=>{h[_]=t(h[_],d[_],4)}),this.cam.setViewOffset(this.lw,this.lh,-h.x*this.lw,-h.y*this.lh,this.lw,this.lh);let u=this.souris;u.vx=t(u.vx,u.x,3),u.vy=t(u.vy,u.y,3);let f=this.plan,g=this.reduit?0:f.derive;this.trem*=Math.exp(-e*5);let v=f.az+(Math.sin(this.t*.21)*.035+u.vx*.07)*g,m=_s(f.el+(Math.sin(this.t*.27+1)*.012-u.vy*.03)*g,-.25,1.5),p=f.dist||8;this.cam.position.set(f.c.x+Math.sin(v)*Math.cos(m)*p,Math.max(.12,f.c.y+Math.sin(m)*p),f.c.z+Math.cos(v)*Math.cos(m)*p);let b=f.c.clone();if(this.trem>5e-4){let _=()=>(Math.random()-.5)*this.trem*1.6;this.cam.position.add(new it(_(),_(),_())),b.add(new it(_(),_(),_()).multiplyScalar(.6))}this.cam.up.set(Math.sin(f.roll),Math.cos(f.roll),0),this.cam.lookAt(b),this.pU.uCam.value.copy(this.cam.position),this.lum2.position.set(f.c.x-3,f.c.y+4,6),this.lum2.intensity=26*this.u.dim.value,this.vit.copy(this.cam.position).sub(this.dernPos).divideScalar(Math.max(e,.001)),this.dernPos.copy(this.cam.position),this.f.uT.value=this.t%97,this.f.uC.value=[.5+h.x,.5-h.y]}rendre(){this.co.render()}ecran(e){let t=e.clone().project(this.cam);return{x:(t.x+1)/2*this.lw,y:(1-t.y)/2*this.lh,z:t.z}}bougieSous(e,t){let i=-1,n=1e9;for(let r=0;r<bt;r++){let a=this.lien[r];if(!a||a.etat==="futur"&&r!==this.h)continue;let o=this.ecran(new it(Ye(r),a.y0,0)),l=this.ecran(new it(Ye(r),a.y0+(r===this.h?this.H:a.H)+.7,0));if(o.z>1)continue;let c=Math.abs(e-o.x);t>l.y-24&&t<o.y+60&&c<n&&(n=c,i=r)}return n<34?i:-1}};function Rn(s){return{...s,c:s.c.map(e=>e.slice())}}function vu(s){return s=_s(s,0,1),s*s*(3-2*s)}function xu(s,e){let t=xi[s]||xi.repos,i=e===""||e==null?.5:e/5;return{H:t.H*(.42+.72*i),W:t.W*(.55+.55*i),tb:t.tb*(.35+1*i),sp:t.sp*(.65+.55*i),fl:t.fl*(.4+1*i),ln:t.ln*(.3+.9*i),ec:t.ec*i*1.6}}function rn(s,e){for(let t=s.anims.length-1;t>=0;t--)s.anims[t].cle===e&&e&&s.anims.splice(t,1)[0].ok()}var k0={or:[1.45,.82,.26],iv:[1,.9,.74],ro:[1.5,.2,.15],bl:[.5,.72,1.25],gr:[.26,.22,.17],ve:[.25,1,.68]},V0={or:"#ebc983",iv:"#f6eedd",ro:"#ff9a90",bl:"#b9cdf6",gr:"#8f8571",ve:"#8fdcc9"},sc=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),Qs=s=>new ye(...k0[s]||s),on=(s,e,t=0)=>new A((s-8)*.5,(e-4.5)*.5,t),rc=class{constructor(e){this.g=e,this.el=[]}mis(e,t,i,n,r,a){return e.visible=!1,this.g.add(e),this.el.push({o:e,t,d:i,f:n,fin:r??1e9}),e}ligne(e,t,i,n="or",r=.05,a={}){let o=i.map(d=>on(d[0],d[1],a.z||0)),l=a.droit||o.length<3?(()=>{let d=new aa;for(let u=1;u<o.length;u++)d.add(new Xs(o[u-1],o[u]));return d})():new Li(o,!1,"catmullrom",a.te==null?.4:a.te),c={uP:{value:0},uC:{value:Qs(n)},uA:{value:1},uTi:{value:a.tirets||0}},h=new Me(new wn(l,Math.max(24,o.length*14),r*.5,8),new Be({uniforms:c,transparent:!0,depthWrite:!1,blending:2,vertexShader:"varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uP,uA,uTi;uniform vec3 uC;varying float x;void main(){if(x>uP)discard;if(uTi>0.&&fract(x*uTi)>.55)discard;gl_FragColor=vec4(uC*uA*(.8+2.6*smoothstep(.04,.0,uP-x)*step(uP,.995)),1.);}"}));return this.mis(h,e,t,(d,u)=>{c.uP.value=d,c.uA.value=u*(a.a||1)},a.fin)}zone(e,t,i,n,r,a="or",o=.14,l={}){let c={uC:{value:Qs(a)},uA:{value:0},uR:{value:new te(Math.abs(n-t),Math.abs(r-i))}},h=new Me(new Ht(1,1),new Be({uniforms:c,transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 uC;uniform vec2 uR;uniform float uA;varying vec2 v;void main(){vec2 e=min(v,1.-v)*uR;float b=smoothstep(.09,.0,min(e.x,e.y));gl_FragColor=vec4(uC*(uA*.34+b*uA*4.),1.);}"}));h.position.copy(on((t+n)/2,(i+r)/2,l.z||-.05));let d=Math.abs(n-t)*.5,u=Math.abs(r-i)*.5;return this.mis(h,e,l.d||.7,(f,g)=>{h.scale.set(l.sens==="y"?d:d*f,l.sens==="y"?u*f:u,1),l.sens==="y"&&(h.position.y=on(0,Math.min(i,r)).y+(r<i?u-u*f/2:u*f/2)),c.uA.value=o*g*(l.bat?1+.5*Math.sin(this.tt*l.bat):1)},l.fin)}texte(e,t,i,n,r=.6,a="iv",o={}){let l=an(n,r*.58,{c:V0[a]||a,f:o.s?'"Bodoni Moda",serif':'"Archivo",sans-serif',st:o.i?"italic":"",w:o.w||(o.s?640:600),op:0}),c=on(t,i,.25),h=l.scale.x;o.g&&(c.x+=h/2),o.dr&&(c.x-=h/2);let d=l.scale.clone();return this.mis(l,e,o.d||.55,(u,f)=>{l.material.opacity=u*f*(o.a||1),l.position.set(c.x,c.y-(1-u)*.16,c.z),l.scale.copy(d).multiplyScalar(1+(o.gros?.35*(1-u):0))},o.fin)}bougie(e,t,i,n,r,a,o={}){let l=a>=i,c=o.w||.5,h=new vt,d=o.c||(l?"or":"bl"),u=o.bas==null?1:o.bas,f=Qs(d),g=new Ui({color:f.clone().multiplyScalar(.55),metalness:.9,roughness:.32,emissive:f.clone().multiplyScalar(.2*u),transparent:!0}),v=new Me(new sn(c*.5,Math.max(.05,Math.abs(a-i)*.5),c*.5,2,.02),g),m=new Me(new zt(.025,(n-r)*.5,.025),g);return v.position.y=((i+a)/2-i)*.5,m.position.y=((n+r)/2-i)*.5,h.add(v,m),h.position.copy(on(t,i)),this.mis(h,e,o.d||.32,(p,b)=>{h.scale.set(1,Math.max(.001,p),1),g.opacity=b*(o.a||1),o.bat&&g.emissive.copy(f).multiplyScalar(.2+.3*(.5+.5*Math.sin(this.tt*o.bat)))},o.fin)}serie(e,t,i,n,r,a={}){r.forEach((o,l)=>this.bougie(e+l*t,i+l*n,...o,{w:n*.62,...a,...o[4]||{}}))}point(e,t,i,n="or",r=.12,a={}){let o=new Me(new en(r*.5,16,12),new Et({color:Qs(n).multiplyScalar(1.5),transparent:!0})),l=on(t,i,.05),c=a.vers?on(...a.vers,.05):null;return o.position.copy(l),this.mis(o,e,a.d||.35,(h,d)=>{o.scale.setScalar(Math.max(.01,h)*(a.bat?1+.35*Math.sin(this.tt*a.bat):1)),o.material.opacity=d,c&&o.position.lerpVectors(l,c,sc((this.tt-(a.tv||e))/(a.dv||.8)))},a.fin)}anneau(e,t,i,n,r="or",a={}){let o=new Me(new la(n*.5,.016,8,60),new Et({color:Qs(r).multiplyScalar(1.3),transparent:!0}));return o.position.copy(on(t,i,.1)),this.mis(o,e,.5,(l,c)=>{o.scale.setScalar(.4+.6*l+(a.bat?.05*Math.sin(this.tt*a.bat):0)),o.material.opacity=l*c},a.fin)}coche(e,t,i,n,r=!0,a={}){this.zone(e,t-.28,i-.28,t+.28,i+.28,r?"or":"ro",.1,{fin:a.fin,bat:r?0:5}),r&&this.ligne(e+.15,.3,[[t-.15,i],[t-.03,i-.13],[t+.2,i+.19]],"or",.06,{droit:1,fin:a.fin}),this.texte(e,t+.55,i,n,.62,r?"iv":"ro",{g:1,fin:a.fin})}temps(e){this.tt=e;for(let t of this.el){let i=(e-t.t)/t.d,n=1-sc((e-t.fin)/.5);if(i<=0||n<=0){t.o.visible=!1;continue}t.o.visible=!0,t.f(sc(i),n)}}},yu=(s,e,t,i,n,r,a=0)=>Array.from({length:n+1},(o,l)=>{let c=l/n;return[s+(e-s)*c,t+(i-t)*c+Math.sin(c*Math.PI*2*3+a)*r]}),G0={s0(s){s.texte(1.4,8,8.1,"Page d\u2019essai, hors points",.7,"or",{s:1,i:1}),s.ligne(3.6,1,[[2,4],[3.4,6.6],[4.2,2.6],[5.6,6],[6.6,3],[8,6.9],[9.2,2.4],[10.8,6.2],[12,3.2],[14,5]],"ro",.07,{fin:5.1}),s.ligne(5.3,1.6,[[2,2.8],[4,4.2],[5.4,3.5],[8,5.2],[9.6,4.5],[12,6.3],[14,6.9]],"or",.09,{fin:11}),s.texte(8.9,8,1.9,"pas une belle phrase",.62,"gr",{fin:11}),s.texte(11.6,8,5.6,"Dans un mois",1,"iv",{s:1}),s.texte(16,8,3.9,"est-ce que tu comprendras pourquoi ?",.84,"or",{s:1,i:1})},s1(s){s.ligne(2.4,1.6,[[1.5,2],[2.6,3],[4.6,5.4]],"or",.1,{fin:11.3}),s.texte(3.9,2.7,4.7,"pousse",.66,"or",{s:1,i:1,fin:11.3}),s.ligne(4.7,.9,[[4.6,5.4],[5.8,4.8],[7,4]],"bl",.1,{fin:11.3}),s.texte(5.1,6.4,3.3,"respire",.66,"bl",{s:1,i:1,fin:11.3}),s.ligne(5.8,1.3,[[7,4],[8.8,5.6],[11,7.6]],"or",.1,{fin:11.3}),s.texte(6.4,8.6,6.8,"repousse",.66,"or",{s:1,i:1,fin:11.3}),s.texte(9,12.4,2.2,"M\xEAme signal,",.7,"iv",{fin:11.3}),s.texte(10.3,12.4,1.3,"autre endroit",.7,"or",{fin:11.3}),s.zone(11.8,.9,3.2,7.1,6.2,"gr",.3),s.ligne(11.9,1,yu(1,7,4.7,4.7,26,1.05),"gr",.05,{a:1.4}),s.bougie(13,4.05,4.3,5.5,4.1,5.3,{w:.55,bat:0,a:.8}),s.texte(14.9,4,2.3,"du bruit",.8,"gr",{s:1,i:1}),s.ligne(16.3,1.5,[[8.9,2.6],[10.2,4.4],[11.2,3.7],[12.4,5.6],[13.3,4.9]],"or",.07),s.bougie(17.6,13.5,4.8,6.2,4.4,6,{w:.55,bat:5}),s.ligne(19,.9,[[13.8,6],[15.2,7.8]],"or",.05,{tirets:7}),s.texte(19.2,12.2,1.9,"une information",.8,"or",{s:1,i:1}),s.anneau(22.9,13.5,5.4,.95,"iv",{bat:5}),s.texte(23,8,8.2,"Note o\xF9 tu es",.9,"iv",{s:1})},s2(s){let i=n=>3.4+n*.048;s.ligne(1.2,.6,[[1.5,3.4],[14.5,3.4]],"gr",.03,{droit:1,fin:11.4}),s.zone(1.8,2.6,3.4,4,i(-10),"ro",.5,{sens:"y",fin:11.4}),s.texte(2,3.3,2.2,"\u2212 10 %",.8,"ro",{fin:11.4}),s.zone(3.5,4.5,3.4,5.9,i(11.1),"or",.5,{sens:"y",fin:11.4}),s.texte(3.7,5.2,4.6,"+ 11 %",.8,"or",{fin:11.4}),s.zone(6.2,9.3,3.4,10.7,i(-50),"ro",.5,{sens:"y",fin:11.4}),s.texte(6.4,8.1,1.9,"\u2212 50 %",.9,"ro",{fin:11.4}),s.zone(7.8,11.4,3.4,12.8,i(100),"or",.5,{sens:"y",d:1.4,fin:11.4}),s.texte(8.5,14.3,7.6,"+ 100 %",.95,"or",{fin:11.4}),s.texte(9.8,5.4,7.6,"pour revenir au point de d\xE9part",.55,"iv",{fin:11.4}),s.serie(11.8,.09,1.4,.62,[[3.2,4.3,3,4.1],[4.1,4.9,3.9,4.7],[4.7,4.8,3.7,3.9],[3.9,4.1,2.9,3.2],[3.2,4.2,2.7,4],[4,5,3.9,4.8]]),s.ligne(13.2,.8,[[5.3,4.8],[12,4.8]],"iv",.05,{droit:1}),s.texte(13.4,13.4,4.8,"entr\xE9e",.6,"iv"),s.ligne(12.7,.8,[[1,2.45],[12,2.45]],"ro",.07,{droit:1}),s.texte(12.8,13.3,2.45,"stop",.7,"ro"),s.texte(15,8.6,1.5,"l\xE0 o\xF9 ton id\xE9e devient fausse",.62,"ro",{s:1,i:1}),s.zone(14,5.3,2.45,12,4.8,"ro",.07),s.texte(17.8,6.2,7.6,"1 \xB7 le stop",.85,"ro",{s:1}),s.texte(18.6,10.4,7.6,"2 \xB7 la taille",.85,"or",{s:1})},s3(s){s.ligne(2.4,.6,[[8.6,.8],[8.6,7.6]],"gr",.03,{droit:1}),s.ligne(2.6,.6,[[2.4,4.2],[14.8,4.2]],"gr",.03,{droit:1}),s.texte(2.8,5.5,8.2,"dans le plan",.62,"or",{s:1,i:1}),s.texte(3,11.7,8.2,"hors plan",.62,"ro",{s:1,i:1}),s.texte(3.1,1.3,5.9,"gagn\xE9",.56,"iv"),s.texte(3.2,1.3,2.5,"perdu",.56,"iv"),s.zone(4.3,2.7,4.5,8.3,7.4,"or",.16),s.texte(5.6,5.5,5.95,"parfait",.95,"or",{s:1}),s.zone(7,2.7,1,8.3,3.9,"iv",.07),s.texte(8.6,5.5,2.45,"le co\xFBt du m\xE9tier",.7,"iv",{s:1}),s.zone(10.3,8.9,1,14.6,3.9,"gr",.3),s.texte(11.8,11.75,2.45,"la le\xE7on est claire",.7,"gr",{s:1}),s.zone(15,8.9,4.5,14.6,7.4,"ro",.22,{bat:5}),s.texte(15.4,11.75,5.95,"le plus dangereux",.68,"ro",{s:1,gros:1}),s.anneau(20,11.75,5.95,3.1,"ro",{bat:6})},s4(s){for(let t=0;t<6;t++){let i=[2.4,3.1,2.7,3.8,3.3,4.2][t];s.zone(1.2+t*.1,7.8,5+t*.56,7.8+i,5.4+t*.56,"ro",.2,{fin:3.6+t*.1}),s.zone(1.2+t*.1,7.8-i,3.6-t*.56,7.8,4-t*.56,"or",.2,{fin:3.6+t*.1}),t>2&&(s.zone(3.9,7.8,5+t*.56,7.8+i*.35,5.4+t*.56,"ro",.16,{fin:8}),s.zone(3.9,7.8-i*.35,3.6-t*.56,7.8,4-t*.56,"or",.16,{fin:8}))}s.texte(1.5,13.6,6.8,"ventes",.55,"ro",{fin:8}),s.texte(1.5,2,2.2,"achats",.55,"or",{fin:8}),s.ligne(4.8,.5,[[5.4,6.6],[10.4,6.6]],"ro",.05,{droit:1,fin:8}),s.ligne(4.8,.5,[[5.4,2.1],[10.4,2.1]],"or",.05,{droit:1,fin:8}),s.texte(6.4,7.9,4.35,"l\u2019\xE9cart s\u2019\xE9largit",.74,"iv",{s:1,i:1,fin:8}),s.ligne(8,1.3,[[1.2,6.4],[2.6,6.8],[4,6.2],[5.4,6.6],[6.8,6.1]],"iv",.07,{te:.1}),s.ligne(8.4,.7,[[1.2,4.6],[13,4.6]],"ro",.05,{droit:1,tirets:24}),s.texte(8.7,14,4.6,"stop",.66,"ro"),s.ligne(10.2,.45,[[6.8,6.1],[7.4,2.9]],"ro",.1,{droit:1}),s.point(11.4,7.4,2.9,"ro",.3,{bat:7}),s.texte(11.6,9.6,2.5,"ex\xE9cut\xE9 ici",.6,"ro",{s:1,i:1}),s.texte(13.4,3.4,3.9,"pr\xE9vu : \u22121 R",.66,"iv",{fin:16.4}),s.texte(14.7,3.4,2.7,"r\xE9el : \u22121,5 R",.78,"ro",{fin:16.4}),s.ligne(16.5,.5,[[7.1,.9],[7.1,8.4]],"or",.04,{droit:1,tirets:18}),s.texte(16.7,9.3,7.7,"annonce \xB7 14 h 30",.74,"or",{s:1}),s.texte(19,3.6,1.2,"connue d\u2019avance",.6,"or",{s:1,i:1})},s5(s){["tendance","EMA 50","EMA 200"].forEach((e,t)=>{let i=3+t*5;s.zone(5+t*.8,i-1.9,4.1,i+1.9,6.4,"gr",.34,{fin:9}),s.texte(5.1+t*.8,i,5.25,e,.72,"iv",{fin:9}),s.ligne(5.3+t*.8,.8,yu(i-1.4,i+1.4,4.5,5,8,.05),"gr",.05,{fin:9})}),s.texte(1.8,8,7.8,"3 arguments",.9,"iv",{s:1,fin:4}),s.texte(3.7,8,7.8,"= 1 seul",1,"or",{s:1,i:1,fin:9.4}),s.texte(7.8,8,2.6,"trois fois le m\xEAme constat",.66,"gr",{fin:9.4}),[["contexte",13.4,2.6,"or"],["niveau",14.3,3.4,"bl"],["signal",14.9,4.2,"ve"],["risque",15.7,5,"ro"]].forEach(([e,t,i,n],r)=>{let a=2.6+r*3.6;s.zone(t,a-1.2,1.6,a+1.2,1.6+i,n,.16,{sens:"y"}),s.texte(t+.1,a,1,e,.66,n)}),s.texte(10.3,8,7.9,"des familles diff\xE9rentes",.84,"iv",{s:1,i:1}),s.texte(20,8,7,"vraiment ind\xE9pendants ?",.66,"or",{})},s6(s){s.serie(1.2,.1,1.1,.6,[[6.6,6.9,5.6,5.8],[5.8,6,4.4,4.6],[4.6,5.8,4.2,5.6],[5.6,6.6,5.4,6.4],[6.4,6.5,5,5.2],[5.2,5.3,4.25,4.5],[4.5,5.6,4.3,5.4]]),s.ligne(2.2,.8,[[1,4],[9.4,4]],"ro",.04,{droit:1,tirets:20}),s.texte(3.9,2.6,3.2,"les stops",.62,"ro",{s:1,i:1,fin:8});for(let e=0;e<16;e++)s.point(5+e*.08,1.6+e*1.37%7.4,3.2-e*.53%1.1,"ro",.13,{fin:9+e*.04});s.texte(6.3,6.6,1.5,"une r\xE9serve d\u2019ordres",.62,"ro",{fin:9.2}),s.bougie(8.2,5.4,5.3,5.4,3.7,3.9,{w:.38}),s.bougie(8.8,6,3.9,4.4,2.3,4.2,{w:.38,d:.8}),s.serie(10.3,.18,6.6,.6,[[4.2,5.6,4.1,5.4],[5.4,6.7,5.3,6.5],[6.5,7.8,6.3,7.6]]),s.anneau(9.3,6,2.8,.8,"iv",{fin:13}),s.coche(15.3,10.9,6.4,"zone prise"),s.coche(16.3,10.9,5.2,"r\xE9action"),s.coche(18.9,10.9,4,"cl\xF4ture ?",!1),s.texte(22,12.4,2.4,"attendre",1,"or",{s:1,i:1})},s7(s){s.texte(2.2,8,4.5,"J\u2019ach\xE8te",1.3,"or",{s:1,i:1,fin:10.8}),s.texte(3.8,8,8.1,"la d\xE9cision d\u2019abord",.66,"iv",{fin:10.8});for(let e=0;e<10;e++){let t=e/10*6.283,i=8+Math.cos(t)*5.4,n=4.5+Math.sin(t)*2.9;s.point(6.5+e*.16,i,n,"or",.22,{fin:10.8,bat:3}),s.ligne(6.6+e*.16,.5,[[i,n],[8+Math.cos(t)*3.4,4.5+Math.sin(t)*1.25]],"or",.035,{droit:1,fin:10.8})}s.texte(9,8,.7,"biais de confirmation",.8,"ro",{s:1,fin:10.8}),s.texte(12.3,8,6.1,"Qu\u2019est-ce qui me prouverait",.92,"iv",{s:1}),s.texte(13.5,8,4.9,"que j\u2019ai tort ?",1.15,"or",{s:1,i:1}),s.texte(16.8,5,2.2,"un plan",.8,"or",{}),s.ligne(17,.3,[[3.9,2.2],[6.1,2.2]],"ro",.06,{droit:1}),s.texte(17.7,10.6,2.2,"une envie",.9,"ro",{gros:1})},s8(s){s.texte(2.3,8,5.4,"une erreur",1,"gr",{s:1,fin:5}),s.ligne(2.6,.3,[[5.7,5.4],[10.3,5.4]],"ro",.05,{droit:1,fin:5}),s.texte(3.7,8,3.8,"une information",1.1,"or",{s:1,i:1,fin:5});for(let t=0;t<5;t++)s.zone(6.4+t*.35,4.3+t*1.55,3,5.5+t*1.55,3.6+t*.75,t<4?"ro":"gr",t<4?.3:.16,{sens:"y",fin:11.4});s.texte(8.6,8,1.8,"peur \xB7 4 sur 5",.84,"ro",{fin:11.4}),[1,2,1,3,4,2,1,3,5,2,4,1,2,3,4,1,5,2,3,1].forEach((t,i)=>s.zone(11.8+i*.2,1.4+i*.67,2,1.85+i*.67,2+t*.95,t>=4?"ro":"or",.32,{sens:"y",d:.35})),s.texte(12.2,8,1.1,"tes pages, une \xE0 une",.56,"gr",{}),s.ligne(17.4,.9,[[.9,5.45],[15.1,5.45]],"iv",.07,{droit:1}),s.texte(17.8,13.2,7.7,"ton seuil",.95,"iv",{s:1,i:1})},s9(s){s.ligne(1.4,2.2,[[1,6.4],[2.2,7.6],[3.4,5.4],[4.6,7.9],[5.8,4.6],[7,7],[8.2,4.2],[9.4,7.4],[10.6,5],[11.8,7.8],[13,4.4],[15,6.8]],"bl",.07),s.texte(1.8,2.5,8.4,"la motivation",.62,"bl",{s:1,i:1}),s.ligne(3.6,1.4,[[1,2.9],[15,2.9]],"or",.1,{droit:1}),s.texte(3.8,2.3,2.1,"la routine",.62,"or",{s:1,i:1}),[["avant",5.6,4.5],["pendant",6.2,8],["apr\xE8s",6.9,11.5]].forEach(([e,t,i])=>{s.point(t,i,2.9,"or",.36,{bat:3}),s.texte(t,i,3.75,e,.62,"iv")}),s.anneau(12.2,5.8,4.75,.55,"ro",{bat:5}),s.anneau(12.4,8.2,4.35,.55,"ro",{bat:5}),s.anneau(12.6,13,4.55,.55,"ro",{bat:5}),s.texte(12.8,13.6,8.5,"surtout ces jours-l\xE0",.55,"ro",{s:1,i:1}),s.texte(18.9,8,.9,"j\u2019ai fait ce que j\u2019avais dit",.82,"or",{s:1,i:1})},s10(s){[["calme",1.5,"or"],["un stop touch\xE9",6.4,"or"],["entr\xE9e trop rapide",7.9,"or"],["taille trop grosse",9.5,"ro"],["",15.6,"ro"]].forEach(([t,i,n],r)=>{s.zone(i,5.2,1.2+r*1.36,7.4,2.4+r*1.36,n,r>2?.4:.2+r*.04,{sens:"y",fin:16.7}),t&&s.texte(i+.1,7.9,1.8+r*1.36,t,.66,r>2?"ro":"iv",{g:1,fin:16.7}),s.texte(.8+r*.1,4.5,1.8+r*1.36,String(r+1),.6,"gr",{s:1,fin:16.7})}),s.ligne(11.8,.6,[[3.6,6.55],[13.6,6.55]],"iv",.08,{droit:1,fin:16.7}),s.texte(12.2,11.6,7.2,"coupe-circuit",.74,"iv",{s:1,i:1,fin:16.7}),s.texte(13.6,2.2,7.2,"r\xE9gl\xE9 \xE0 froid",.55,"bl",{fin:16.7}),s.zone(16.9,3.4,2.4,12.6,6.6,"ro",.3,{d:.18,fin:18.8}),s.texte(16.9,8,4.5,"STOP",2.2,"iv",{d:.15,gros:1,w:700,fin:18.8}),s.texte(19,8,4.5,"Tu fermes.",1.4,"or",{s:1,i:1})},s11(s){s.texte(1.7,8,4.6,"+ 30 \u20AC",1.9,"iv",{s:1,fin:5.8}),s.texte(3.4,11.7,4.6,"?",1.9,"or",{s:1,i:1,fin:5.8}),s.zone(6.1,2.4,5.4,5.6,4.8,"ro",.3,{sens:"y",fin:12.4}),s.texte(6.3,1.4,5.05,"10 \u20AC",.58,"ro",{fin:12.4}),s.zone(7.2,2.4,5.4,5.6,7.2,"or",.28,{sens:"y",fin:12.4}),s.texte(7.4,1.4,6.3,"30 \u20AC",.58,"or",{fin:12.4}),s.texte(8.2,4,3.5,"3 R",1.3,"or",{s:1,fin:12.4}),s.zone(9.2,9.4,5.4,12.6,1.8,"ro",.3,{sens:"y",fin:12.4}),s.texte(9.4,13.7,3.6,"60 \u20AC",.58,"ro",{fin:12.4}),s.zone(10,9.4,5.4,12.6,7.2,"or",.28,{sens:"y",fin:12.4}),s.texte(10.2,13.7,6.3,"30 \u20AC",.58,"or",{fin:12.4}),s.texte(11,11,.95,"0,5 R",1.1,"iv",{s:1,fin:12.4}),s.ligne(13,3.4,[[1,2.2],[2.6,3.4],[3.6,3],[5.2,4.9],[6.4,4.4],[8.2,7],[9.4,6.1],[10.6,6.4],[12,4.6],[13.4,5.1]],"or",.09),s.texte(14.9,3,7.8,"en R",.8,"or",{s:1,i:1}),s.point(19.6,8.2,7,"iv",.28,{bat:4}),s.ligne(19.6,.6,[[8.2,7],[14.6,7]],"iv",.04,{droit:1,tirets:14}),s.zone(18.6,8.2,5.1,13.4,7,"ro",.13,{sens:"y"}),s.texte(18.8,11,7.8,"drawdown",.8,"ro",{s:1,i:1}),s.point(20.8,13.4,5.1,"ro",.28,{bat:5})},s12(s){for(let e=0;e<12;e++)for(let t=0;t<5;t++){let i=[2,6,9].includes(e),n=.5+(e*5+t)*37%10*.055;s.zone(1.4+(e*5+t)*.07,1.5+e*1.1,1.3+t*1.3,2.2+e*1.1,1.3+t*1.3+n,"or",.22,{sens:"y",d:.3,fin:i?16.6:13+e*.05})}s.texte(3,8,8.3,"toutes ces pages, c\u2019est toi",.74,"iv",{s:1,i:1,fin:10.8}),s.texte(11.5,8,8.3,"trois colonnes",1,"or",{s:1,i:1,fin:16.6}),s.ligne(17,2.6,[[1.4,3.2],[14.8,3.2]],"or",.1,{droit:1}),s.texte(17.4,4,2.2,"court, et tenu",.8,"or",{s:1}),s.ligne(18.8,.7,[[1.4,6.2],[2.6,7.4],[3.8,6.4],[5,7.6],[6,6.6]],"gr",.07,{a:1.6}),s.texte(19.7,9.4,6.8,"parfait, puis abandonn\xE9",.66,"gr",{})}};function bu(s,e){let t=s.planche;Ks(t);let i=new rc(t);return G0[e](i),t.userData.atelier=i,i}var ba=class{constructor(e,t,i){this.base=e,this.mots=t,this.sto=i,this.on=!0,this.ac=null,this.vx={},this.am={},this.act=null,this.on=i.lire("ji_son","1")!=="0"}fermer(){this.taire();for(let e in this.am)this.am[e].e.pause();this.ac&&this.ac.suspend()}ouvrir(){if(this.ac){this.ac.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ac=new e,navigator.audioSession&&(navigator.audioSession.type="playback")}catch{return}let t=this.ac,i=(h,d)=>{let u=t.createGain();return u.gain.value=h,u.connect(d),u},n=t.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=4,n.connect(t.destination),this.M=i(this.on?1:0,n),this.bM=i(1,this.M),this.bV=i(1.15,this.M),this.bE=i(.8,this.M);let r=t.sampleRate*2,a=this.br=t.createBuffer(1,r,t.sampleRate),o=a.getChannelData(0);for(let h=0;h<r;h++)o[h]=Math.random()*2-1;let l=t.createBuffer(2,t.sampleRate*2.6,t.sampleRate);for(let h=0;h<2;h++){let d=l.getChannelData(h);for(let u=0;u<d.length;u++)d[u]=(Math.random()*2-1)*Math.pow(1-u/d.length,3.2)}this.rv=t.createConvolver(),this.rv.buffer=l;let c=i(.35,this.M);this.rv.connect(c),document.addEventListener("visibilitychange",()=>{document.hidden?t.suspend():t.resume()})}basculer(){return this.on=!this.on,this.sto.ecrire("ji_son",this.on?"1":"0"),this.ac&&this.M.gain.setTargetAtTime(this.on?1:0,this.ac.currentTime,.08),this.on}_piste(e){if(this.am[e])return this.am[e];let t=new Audio;t.crossOrigin="anonymous",t.loop=e!=="finale",t.preload="auto",t.src=this.base+"audio/"+e+".mp3";let i=this.ac.createGain();return i.gain.value=0,this.ac.createMediaElementSource(t).connect(i),i.connect(this.bM),this.am[e]={e:t,g:i}}ambiance(e,t=.3,i=1.6){if(!this.ac)return;let n=this.ac.currentTime;for(let a in this.am)if(a!==e&&a!=="finale"){let o=this.am[a];o.g.gain.setTargetAtTime(0,n,i/3),clearTimeout(o.z),o.z=setTimeout(()=>o.e.pause(),i*2200)}if(this.act=e,!e)return;let r=this._piste(e);clearTimeout(r.z),r.v=t,r.e.paused&&r.e.play().catch(()=>{}),r.g.gain.setTargetAtTime(t,n,i/3)}finale(e,t,i=.62){if(!this.ac)return;let n=this._piste("finale"),r=this.ac.currentTime;try{n.e.currentTime=e}catch{}n.e.play().catch(()=>{}),n.g.gain.cancelScheduledValues(r),n.g.gain.setTargetAtTime(i,r,e>5?.02:.8),clearTimeout(n.z),n.z=setTimeout(()=>{n.g.gain.setTargetAtTime(0,this.ac.currentTime,.9),setTimeout(()=>n.e.pause(),3600)},t*1e3)}finaleStop(){let e=this.am.finale;e&&(e.g.gain.setTargetAtTime(0,this.ac.currentTime,.4),clearTimeout(e.z),e.z=setTimeout(()=>e.e.pause(),1600))}baisser(e){this.ac&&this.bM.gain.setTargetAtTime(e?.34:1,this.ac.currentTime,e?.18:.6)}charger(e){return this.ac?this.vx[e]||(this.vx[e]=fetch(this.base+"audio/v/"+e+".mp3").then(t=>t.ok?t.arrayBuffer():Promise.reject()).then(t=>new Promise((i,n)=>this.ac.decodeAudioData(t,i,n))).catch(()=>(delete this.vx[e],null))):Promise.resolve(null)}async dire(e){this.taire();let t=this.jv={},i=(this.mots[e]||{d:3}).d,n=await Promise.race([this.charger(e),new Promise(o=>setTimeout(()=>o(null),3500))]);if(this.jv!==t)return null;let r={cle:e,d:i,mots:(this.mots[e]||{m:[]}).m},a;if(r.fini=new Promise(o=>{r._ok=o}),n&&this.ac&&this.ac.state==="running"){let o=this.ac.createBufferSource();o.buffer=n,o.connect(this.bV),o.start();let l=this.ac.currentTime;r.temps=()=>this.ac.currentTime-l,r.s=o}else{let o=performance.now();r.temps=()=>(performance.now()-o)/1e3}return this.baisser(!0),a=setTimeout(()=>r._ok(!0),i*1e3+120),r.stop=()=>{if(clearTimeout(a),r.s)try{r.s.stop()}catch{}r._ok(!1)},r.fini.then(()=>{this.voix===r&&(this.voix=null,this.baisser(!1))}),this.voix=r,r}taire(){if(this.jv=null,this.voix){let e=this.voix;this.voix=null,this.baisser(!1),e.stop()}}_o(e,t,i,n,r="sine",a,o){let l=this.ac,c=l.createOscillator(),h=l.createGain(),d=l.currentTime+t;c.type=r,c.frequency.setValueAtTime(e,d),a&&c.frequency.exponentialRampToValueAtTime(a,d+i),h.gain.setValueAtTime(1e-4,d),h.gain.exponentialRampToValueAtTime(n,d+Math.min(.012,i/4)),h.gain.exponentialRampToValueAtTime(1e-4,d+i),c.connect(h),h.connect(this.bE),o&&h.connect(this.rv),c.start(d),c.stop(d+i+.05)}_b(e,t,i,n,r,a=1,o="bandpass",l,c=.02){let h=this.ac,d=h.createBufferSource(),u=h.createBiquadFilter(),f=h.createGain(),g=h.currentTime+e;d.buffer=this.br,d.loop=!0,u.type=o,u.Q.value=a,u.frequency.setValueAtTime(n,g),u.frequency.exponentialRampToValueAtTime(r||n,g+t),f.gain.setValueAtTime(1e-4,g),f.gain.exponentialRampToValueAtTime(i,g+c),f.gain.exponentialRampToValueAtTime(1e-4,g+t),d.connect(u),u.connect(f),f.connect(this.bE),l&&f.connect(this.rv),d.start(g,Math.random()),d.stop(g+t+.05)}fx(e,t=0){if(!this.ac||!this.on)return;let i=[523.25,587.33,659.25,783.99,880,1046.5];({tic:()=>this._o(1900,0,.05,.05,"triangle"),touche:()=>this._b(0,.035,.05,2600+Math.random()*1400,1800,3),goutte:()=>{let n=i[this.gi=((this.gi||0)+1)%6];this._o(n*1.5,0,.1,.1,"sine",n*.75,1),this._o(n,.06,1.1,.085,"sine",0,1),this._o(n*2,.06,.7,.03,"sine",0,1)},souffle:()=>this._b(0,.9,.22,240,2600,.8,"bandpass",1,.45),descente:()=>this._b(0,1.1,.2,2400,160,.8,"bandpass",1,.12),impact:()=>{this._o(120,0,1.5,.75,"sine",32),this._b(0,.5,.35,900,90,.6,"lowpass"),this._b(.02,1.8,.06,5200,1800,.7,"bandpass",1)},coeur:()=>{this._o(62,0,.16,.5,"sine",40),this._o(56,.19,.2,.36,"sine",36)},gel:()=>{this._o(1500,0,1.6,.05,"sine",420,1),this._o(90,0,1.2,.4,"sine",38),this._b(0,.7,.1,6e3,900,2,"bandpass",1)},degel:()=>{this._b(0,.8,.13,500,4200,1.4,"bandpass",1,.5),this._o(420,0,.8,.045,"sine",1200,1)},allume:()=>{this._b(0,.55,.2,700,3400,.8,"bandpass",1,.05),this._o(196,.04,1.4,.1,"triangle",0,1),this._o(392,.06,1.6,.06,"sine",0,1)},meche:()=>{let n=392*Math.pow(2,[0,2,4,7,9][t%5]/12)*(1+Math.floor(t/20));this._b(0,.1,.05,2600,3800,1.5),this._o(n,0,.5,.05,"triangle",0,1)},oui:()=>{[392,493.9,587.3,784].forEach((n,r)=>this._o(n,r*.05,1.8,.1,"triangle",0,1)),this._o(98,0,1.4,.4,"sine",49),this._b(0,.8,.1,900,5200,.8,"bandpass",1,.1)},non:()=>{for(let n=0;n<9;n++)this._b(n*.045*(1+Math.random()),.07,.28,2400+Math.random()*3800,900,4);this._o(146.8,.02,1.6,.16,"sawtooth",55,1),this._o(70,0,1.2,.6,"sine",30)},sceau:()=>{this._o(170,0,.28,.4,"sine",62),this._b(0,.12,.22,1500,500,1),this._o(784,.02,.9,.04,"sine",0,1)},grave:()=>{for(let n=0;n<14;n++)this._o(1300+Math.random()*2600,n*.07,.5,.018,"sine",0,1);this._b(0,1.6,.05,5e3,2600,1.2,"bandpass",1,.5)}}[e]||(()=>{}))()}charge(e){if(!this.ac||!this.on)return;let t=this.ac,i=t.currentTime;if(e){let n=t.createOscillator(),r=t.createOscillator(),a=t.createBiquadFilter(),o=t.createGain();n.type="sawtooth",r.type="sine",n.frequency.setValueAtTime(55,i),n.frequency.exponentialRampToValueAtTime(220,i+1.5),r.frequency.setValueAtTime(110,i),r.frequency.exponentialRampToValueAtTime(880,i+1.5),a.type="lowpass",a.frequency.setValueAtTime(120,i),a.frequency.exponentialRampToValueAtTime(2600,i+1.5),o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.26,i+1.4),n.connect(a),r.connect(a),a.connect(o),o.connect(this.bE),o.connect(this.rv),n.start(),r.start(),this.ch={o:n,p:r,g:o}}else if(this.ch){let n=this.ch;this.ch=null,n.g.gain.cancelScheduledValues(i),n.g.gain.setTargetAtTime(1e-4,i,.06),n.o.stop(i+.5),n.p.stop(i+.5)}}};var uc={};Fu(uc,{EMOS:()=>Ma,EMO_LIB:()=>ac,FOCUS:()=>Mu,FOCUS_ESSAI:()=>Su,HORS:()=>Sa,JOURS:()=>tr,Journal:()=>er,MAX_ACTIFS:()=>oc,MAX_TRADES:()=>wa,calculs:()=>Aa,completer:()=>ar,dateFr:()=>Ln,dow:()=>Dn,emoVide:()=>In,enHeure:()=>nr,envoi:()=>lc,esc:()=>W0,ficheVide:()=>rr,fr:()=>wu,heure:()=>Un,heuresDans:()=>hc,isoPlus:()=>ir,lireHeure:()=>Qt,num:()=>ln,pageVide:()=>Ta,signe:()=>j0,tenu:()=>cc,tradeVide:()=>Ea,watchlist:()=>sr});var Mu=[["Les bases de la lecture de march\xE9","Lire avant d\u2019agir","L\u2019actif observ\xE9 et sa phase de march\xE9 \xB7 la bougie ou la figure qui t\u2019a marqu\xE9 \xB7 si tu as trad\xE9 : l\u2019argument de lecture de ton entr\xE9e.","Ex. : je note la phase de march\xE9 de chaque actif avant toute entr\xE9e"],["La gestion du risque","Le prix d\u2019une erreur","Pour chaque trade : le stop, le risque en euros et en % du capital, le R vis\xE9. Sans trade : la situation du jour et son calcul de taille.","Ex. : stop pos\xE9 avant l\u2019entr\xE9e, 1 % de risque maximum"],["La psychologie du trader","Plan respect\xE9 ?","Pour chaque trade : \xAB plan respect\xE9 \xBB oui ou non. Sans trade : as-tu eu envie d\u2019entrer hors plan ? Qu\u2019as-tu fait ?","Ex. : je coche \xAB plan respect\xE9 \xBB honn\xEAtement, m\xEAme sur un gagnant"],["Le day trading et l\u2019actualit\xE9","L\u2019agenda d\u2019abord","Les annonces trois \xE9toiles et leur heure \xB7 ta fen\xEAtre de trading et si tu l\u2019as respect\xE9e \xB7 un trade pendant une annonce : pourquoi.","Ex. : pas de position autour du CPI de 14 h 30"],["Fibonacci, RSI et confluence","Combien d\u2019arguments ?","Pour chaque trade ou setup : le nombre d\u2019\xE9l\xE9ments de confluence (sur 8) et lesquels. Moins de 3 : signale-le.","Ex. : je n\u2019entre qu\u2019\xE0 partir de 3 confluences sur 8"],["Order blocks, FVG et liquidit\xE9","La check-list en action","Pour chaque trade ou setup : les crit\xE8res coch\xE9s, ceux qui manquaient, et ta d\xE9cision.","Ex. : ma check-list OB / FVG avant chaque entr\xE9e"],["Pourquoi 95 % des traders perdent","Plan, ou biais ?","\xC0 chaque trade ou envie de trade : ta r\xE9ponse \xE0 la question d\u2019entr\xE9e \xB7 le biais rep\xE9r\xE9, ou \xAB aucun \xBB.","Ex. : avant chaque entr\xE9e, je me demande \xAB plan ou biais ? \xBB"],["Les \xE9motions du march\xE9","La colonne \xE9motion","Pour chaque trade : l\u2019\xE9motion \xE0 l\u2019entr\xE9e et \xE0 la sortie, avec son intensit\xE9. Sans trade : l\u2019\xE9motion dominante et ce qu\u2019elle te poussait \xE0 faire.","Ex. : \xE9motion not\xE9e \xE0 l\u2019entr\xE9e et \xE0 la sortie, avec l\u2019intensit\xE9"],["Discipline et routines","Routine coch\xE9e","Pr\xE9paration faite \xB7 s\xE9ance conforme au plan \xB7 d\xE9briefing fait \xB7 ta note de discipline sur 5.","Ex. : pr\xE9paration, s\xE9ance, d\xE9briefing : tout est coch\xE9"],["G\xE9rer le tilt et les s\xE9ries noires","La temp\xE9rature","Ta temp\xE9rature de 1 \xE0 5 avant et apr\xE8s la s\xE9ance \xB7 un coupe-circuit d\xE9clench\xE9 : lequel, et l\u2019as-tu respect\xE9 ?","Ex. : coupe-circuit \xE0 \u22122 R, je ferme la plateforme"],["Prop firm et mesure de la performance","Compte en R","Chaque trade en R \xB7 ton total de la semaine en R \xB7 ton drawdown en cours, comme sur un challenge.","Ex. : tout en R, et je suis mon drawdown"],["Bilan et autonomie","Ton journal d\u2019autonome","Toutes les colonnes des 12 semaines \xB7 une ligne par jour : ce que tu garderas apr\xE8s le programme.","Ex. : la routine que je garde apr\xE8s le programme"]],Su=["Page d\u2019essai","Prendre tes rep\xE8res","Avant ta semaine 1, d\xE9couvre ton journal sur une ou deux pages. Elles ne comptent pas dans tes points.","Ex. : je d\xE9couvre mon journal et je note ce que j\u2019observe"],Ma=["serein","ennui","peur","FOMO","avidit\xE9","euphorie","espoir","regret","col\xE8re","soulagement"],ac={FOMO:"peur de rater (FOMO)",col\u00E8re:"col\xE8re (envie de se refaire)"},Sa="Hors watchlist",oc=3,wa=12,tr=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],W0=s=>String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),ln=s=>{if(s===""||s==null)return null;let e=parseFloat(String(s).replace(/[\s\u00a0\u202f]/g,"").replace(",",".").replace("\u2212","-"));return isFinite(e)?e:null},wu=(s,e)=>{if(s==null||!isFinite(s))return"\u2014";let t=Math.pow(10,e||0);return String(Math.round(s*t)/t).replace(".",",").replace("-","\u2212")},j0=s=>(s>0?"+":"")+wu(s,2),ir=(s,e)=>{let t=new Date(s+"T12:00:00Z");return t.setUTCDate(t.getUTCDate()+e),t.toISOString().slice(0,10)},Dn=s=>{let e=new Date(String(s||"").slice(0,10)+"T12:00:00Z").getUTCDay();return isNaN(e)?0:e},Ln=s=>{if(!s)return"";let e=s.split("-");return e[2]+"/"+e[1]},Un=s=>{if(!s)return null;let e=String(s).split(":");return+e[0]+(+e[1]||0)/60},nr=s=>String(Math.floor(s)).padStart(2,"0")+":"+String(Math.round(s%1*60)).padStart(2,"0"),Qt=s=>{let e=Un(s);if(e==null)return"\u2014";let t=Math.round(e%1*60);return Math.floor(e)+" h"+(t?" "+String(t).padStart(2,"0"):"")},er=class{constructor(e){this.poser(e)}poser(e){this.d=e,this.auj=e.aujourdhui,this.jours=e.jours||[],this.bilans=e.bilans||[],this.debut=e.debut||null}position(e){if(this.d.position&&e===this.auj)return this.d.position;let t=this.debut;if(!t)return{semaine:1,jour:0,etat:"ouvert"};let i=Math.round((Date.parse(e+"T12:00:00Z")-Date.parse(t+"T12:00:00Z"))/864e5);if(!isFinite(i)||i<0)return{semaine:0,jour:0,etat:"avant"};let n=Math.floor(i/7)+1,r=i%7;return n>12?{semaine:12,jour:0,etat:"fini"}:r>=1&&r<=5?{semaine:n,jour:r,etat:"ouvert"}:{semaine:n,jour:0,etat:"weekend"}}date(e,t){return this.debut&&e?ir(this.debut,7*(e-1)+t):null}estEssai(e){return!e.semaine||(this.debut?e.date<this.debut:!1)}essais(){return this.jours.filter(e=>this.estEssai(e)).sort((e,t)=>e.date<t.date?-1:1)}semaine(e){return e?this.jours.filter(t=>!this.estEssai(t)&&(this.debut?t.date>=this.date(e,1)&&t.date<=this.date(e,5):t.semaine===e)):this.essais()}jour(e,t){if(!e)return this.essais()[t-1]||null;if(!this.debut)return this.semaine(e).find(n=>n.jour===t)||null;let i=this.date(e,t);return this.semaine(e).find(n=>n.date===i)||null}duJour(){return this.jours.find(e=>e.date===this.auj)||null}bilan(e){return this.bilans.find(t=>t.semaine===e)||null}focus(e){return e?Mu[e-1]:Su}stats(e){let t={tenus:0,pris:0,refuses:0,gagnants:0,perdants:0,zero:0,total:0,conformes:0,rConf:0,rHors:0,tenues:0,applicables:0,cumul:0,sommet:0,baisse:0};return this.semaine(e).slice().sort((i,n)=>i.jour-n.jour).forEach(i=>{let n=Dn(i.date);i.tenu&&n>=1&&n<=5&&t.tenus++;let r=i.donnees.discipline||{};typeof r.reglesTenues=="number"&&typeof r.reglesApplicables=="number"&&r.reglesApplicables>0&&(t.tenues+=r.reglesTenues,t.applicables+=r.reglesApplicables),(i.donnees.trades||[]).forEach(a=>{if(a.resultat==="non pris"){t.refuses++;return}typeof a.resultat=="number"&&(t.pris++,t.total+=a.resultat,a.resultat>0?t.gagnants++:a.resultat<0?t.perdants++:t.zero++,a.plan===!0?(t.conformes++,t.rConf+=a.resultat):t.rHors+=a.resultat,t.cumul+=a.resultat,t.cumul>t.sommet&&(t.sommet=t.cumul),t.sommet-t.cumul>t.baisse&&(t.baisse=t.sommet-t.cumul))})}),t.points=Math.min(25,5*t.tenus),t.respect=t.applicables?Math.round(100*t.tenues/t.applicables):null,t.esperance=t.pris?t.total/t.pris:null,t}allee(){let e=[];for(let t=0;t<60;t++){let i=Math.floor(t/5)+1,n=t%5+1,r=this.jour(i,n),a=this.date(i,n);e.push(r?{etat:r.tenu?"tenu":"incomplet",note:(r.donnees.discipline||{}).note,j:r,s:i,n,date:a}:{etat:a&&a<this.auj?"manque":"futur",s:i,n,date:a})}return e}};function sr(s){let e=s&&s.prep||{};if(e.watchlist&&e.watchlist.length)return e.watchlist;let t=(s&&s.trades||[]).find(i=>i&&i.actif&&i.actif!==Sa);return[{actif:t?t.actif:"",contexte:e.contexte||"",niveaux:e.niveaux||"",siA:e.siA||"",alorsA:e.alorsA||"",siB:e.siB||"",alorsB:e.alorsB||""}]}var Eu=["actif","contexte","niveaux","siA","alorsA","siB","alorsB"],rr=()=>Object.fromEntries(Eu.map(s=>[s,""])),In=()=>({mot:"",n:""});function Ea(s){return{emoAvant:In(),emoPendant:In(),emoApres:In(),nonPris:!1,heure:s||"",actif:"",entree:"",stop:"",objectif:"",taille:"",risqueEur:"",risquePct:"",rVise:"",resultat:"",extra:"",capture:"",sens:"",plan:null}}function Ta(){return{prep:{fenetreDe:"",fenetreA:"",emotion:In(),annonces:"",focus:"",watchlist:[rr()]},bilan:{observe:"",bienFait:"",lecon:""},discipline:{reglesTenues:"",reglesApplicables:"",deviation:"",preparation:null,conforme:null,debrief:null,note:""},trades:[]}}function ar(s){let e=Ta(),t=JSON.parse(JSON.stringify(s||{})),i={...e.prep,...t.prep||{}};return i.emotion={...In(),...i.emotion||{}},i.watchlist=sr(t).map(n=>({...rr(),...n})),["contexte","niveaux","siA","alorsA","siB","alorsB"].forEach(n=>delete i[n]),{prep:i,bilan:{...e.bilan,...t.bilan||{}},discipline:{...e.discipline,...t.discipline||{}},trades:(t.trades||[]).map(n=>{let r={...Ea(),...n};return["emoAvant","emoPendant","emoApres"].forEach(a=>{r[a]={...In(),...n[a]||{}}}),r.nonPris=r.resultat==="non pris"||!!r.nonPris,r})}}function Aa(s,e){let t=ln(s.entree),i=ln(s.stop),n=ln(s.objectif),r=ln(s.risqueEur),a=ln(e);return{rv:t!=null&&i!=null&&n!=null&&t!==i?Math.abs(n-t)/Math.abs(t-i):null,pct:r!=null&&a?100*r/a:null}}function lc(s,e){let t=l=>typeof l=="string"?l.trim():l,i={prep:{},bilan:{},discipline:{},trades:[]},n=l=>({mot:l&&l.mot||"",n:l&&l.n!==""&&l.n!=null?l.n:""}),r=s.prep;Object.assign(i.prep,{fenetreDe:r.fenetreDe,fenetreA:r.fenetreA,emotion:n(r.emotion),annonces:t(r.annonces),focus:t(r.focus),watchlist:r.watchlist.map(l=>Object.fromEntries(Eu.map(c=>[c,t(l[c]||"")])))}),["observe","bienFait","lecon"].forEach(l=>{i.bilan[l]=t(s.bilan[l]||"")});let a=s.discipline,o=l=>ln(l)==null?"":ln(l);return Object.assign(i.discipline,{reglesTenues:o(a.reglesTenues),reglesApplicables:o(a.reglesApplicables),deviation:t(a.deviation||""),preparation:a.preparation,conforme:a.conforme,debrief:a.debrief,note:a.note}),i.trades=s.trades.map(l=>{let c=Aa(l,e),h=u=>u==null?"":Math.round(u*100)/100,d={emoAvant:n(l.emoAvant),emoPendant:n(l.emoPendant),emoApres:n(l.emoApres),nonPris:!!l.nonPris,heure:l.heure||"",actif:l.actif||"",taille:t(l.taille||""),extra:t(l.extra||""),capture:t(l.capture||""),sens:l.sens||"",plan:l.plan,risquePct:h(c.pct),rVise:h(c.rv)};return["entree","stop","objectif","risqueEur"].forEach(u=>{d[u]=o(l[u])}),d.resultat=l.nonPris?"non pris":o(l.resultat),d}),i.focusNote=!!i.prep.focus,i}var cc=s=>!!s.bilan.observe.trim()&&!!(s.bilan.lecon.trim()||s.bilan.bienFait.trim());function hc(s,e,t){let i=[];return String(s||"").split(/[\n,;]+/).forEach(n=>{let r=n.match(/(\d{1,2})\s*[h:]\s*(\d{2})?/i);if(!r)return;let a=+r[1]+(+r[2]||0)/60;if(a>=24)return;let o=n.replace(r[0],"").replace(/^[\s·:\-–à]+|[\s·:\-–à]+$/g,""),l=!1;if(e!=null&&t!=null&&e!==t){let c=((t-e)%24+24)%24;l=((a-e)%24+24)%24<=c}i.push({h:a,t:(o?o.slice(0,16)+" \xB7 ":"")+Qt(nr(a)),dedans:l})}),i.slice(0,6)}var{esc:Ee,num:ft,fr:ci,signe:ei}=uc,Ce=(s,e=document)=>e.querySelector(s),Ni=(s,e=document)=>[...e.querySelectorAll(s)],dc={lire:s=>localStorage.getItem(s),ecrire:(s,e)=>localStorage.setItem(s,e)},Nn=(s,e)=>{try{let t=dc.lire(s);return t==null||t===""?e:t}catch{return e}},Fi=(s,e)=>{try{dc.ecrire(s,e)}catch{}},cn="\xA0",Tt=s=>new Promise(e=>setTimeout(e,s)),Tu={serein:"serein",ennui:"ennui",peur:"peur",FOMO:"FOMO",avidit\u00E9:"avidit\xE9",euphorie:"euphorie",espoir:"espoir",regret:"regret",col\u00E8re:"col\xE8re",soulagement:"soulagement"},Au={serein:"Une flamme droite. C\u2019est l\u2019\xE9tat \xE0 prot\xE9ger.",ennui:"Elle couve. L\u2019ennui pousse \xE0 cliquer pour s\u2019occuper.",peur:"Elle tremble. La peur coupe trop t\xF4t.",FOMO:"Elle est aspir\xE9e. Le march\xE9 part sans toi, et tu veux courir apr\xE8s.",avidit\u00E9:"Elle gonfle. Elle en veut toujours un peu plus.",euphorie:"Elle cr\xE9pite. Juste apr\xE8s un gain, la taille a tendance \xE0 grimper.",espoir:"Elle monte doucement. L\u2019espoir garde les pertes trop longtemps.",regret:"Elle penche en arri\xE8re, vers le trade d\u2019hier.",col\u00E8re:"Elle br\xFBle tout. C\u2019est l\u2019envie de se refaire.",soulagement:"Elle se d\xE9tend. Laisse-la se poser avant de d\xE9cider."},q0=["XAUUSD","BTCUSDT","NAS100","GER40","EURUSD","CAC40"],X0=[["14 h 30","CPI US"],["14 h 30","NFP"],["14 h 15","BCE"],["20 h 00","FOMC"]],Ca=class{constructor(e){e.stockage&&(dc=e.stockage),this.o=e,this.pont=e.pont,this.el=e.racine,this.reduit=matchMedia("(prefers-reduced-motion:reduce)").matches,this.rapide=Nn("ji_rythme","")==="rapide",this.son=new ba(e.base,e.mots,{lire:Nn,ecrire:Fi}),this.vue="seuil",this.jeton=0,this.cap="",this.el.innerHTML=this._gabarit(),this.cv=Ce("#ji-gl",this.el),this.boucle=!0;try{let t=e.tier!=null?e.tier:this._force();this.M=new ya(this.cv,{tier:t,reduit:this.reduit})}catch(t){throw this.el.classList.add("sans3d"),t}this._brancher()}_force(){let e=matchMedia("(pointer:coarse)").matches,t=navigator.hardwareConcurrency||4,i=navigator.deviceMemory||4;return e?t>=6&&i>=4?1:0:t>=4?2:1}_gabarit(){let e=t=>`<svg viewBox="0 0 24 24" aria-hidden="true">${t}</svg>`;return`<canvas id="ji-gl" aria-label="Ton journal en trois dimensions : une bougie par jour de s\xE9ance."></canvas><div class="ji-ombre" aria-hidden="true"></div>
    <header class="ji-haut"><button type="button" class="ji-marque" data-a="allee"><img src="${this.o.base}logo.png" alt="" width="38" height="38"><span>Mon journal</span></button>
      <nav class="ji-fil" aria-label="Les trois actes de ta journ\xE9e"></nav>
      <div class="ji-outils"><button type="button" data-a="recap" class="ji-o ji-si-page">${e('<path d="M6 4h9l3 3v13H6z"/><path d="M9 11h6M9 15h6"/>')}<span>Ma page</span></button>
      <button type="button" data-a="rythme" class="ji-o" aria-pressed="false">${e('<path d="M4 6l7 6-7 6zM13 6l7 6-7 6z"/>')}<span>Rapide</span></button>
      <button type="button" data-a="son" class="ji-o" aria-pressed="true">${e('<path d="M4.500 9.600h3l4-3.400v11.600l-4-3.400h-3z"/><path class="on" d="M15 9.400a3.800 3.800 0 0 1 0 5.200M17.500 7a7.200 7.200 0 0 1 0 10"/><path class="off" d="m15.400 9.700 4.600 4.600M20 9.700l-4.600 4.600"/>')}<span>Son</span></button>${this.o.quitter?`<button type="button" data-a="quitter" class="ji-o" aria-label="Quitter le journal">${e('<path d="M6 6l12 12M18 6 6 18"/>')}<span>Quitter</span></button>`:""}</div></header>
    <main class="ji-etape" aria-live="polite"></main><section class="ji-plein" hidden></section><div class="ji-suivi" aria-hidden="true"></div>
    <p class="ji-voixoff" aria-live="polite"></p><button type="button" class="ji-passer" data-a="passer" hidden>Passer</button><aside class="ji-feuille" hidden></aside><p class="ji-dire" role="status"></p><div class="ji-voile"><i></i></div>`}dire(e,t){let i=Ce(".ji-dire",this.el);i.textContent=e,i.className="ji-dire vu"+(t?" err":""),clearTimeout(this.zd),this.zd=setTimeout(()=>i.classList.remove("vu"),3800)}async demarrer(){let e=this.M,t=await this.pont.api("journal");if(!t||!t.ok)throw new Error(t&&t.erreur||"Journal indisponible");this.J=new er(t.journal),this.cap=this.J.d.capital||Nn("tfj_capital",""),await Promise.race([Promise.all(['italic 500 40px "Bodoni Moda"','640 40px "Bodoni Moda"','600 40px "Archivo"'].map(o=>document.fonts.load(o))).catch(()=>{}),Tt(2500)]),this.poserAllee(),e.fl.A=0,e.u.dim.value=.5,this.cadre(!1),e.poser({c:[0,1.6,0],az:-.35,el:.02,l:7,h:5.6},0),this.maj();let i=performance.now(),n=0,r=0,a=o=>{if(!this.boucle)return;requestAnimationFrame(a);let l=(o-i)/1e3;i=o,!document.hidden&&(e.avance(l),this.auCadre&&this.auCadre(l),e.rendre(),l<.3&&(n+=l,++r===90&&(r/n<32&&(e.qual||1)>.5&&(e.qual=(e.qual||1)*.8,e.qual<.6&&(e.bloom.strength=.5),e.taille()),r=n=0)))};this.o.test||requestAnimationFrame(a),Ce(".ji-voile",this.el).classList.add("fini"),this.seuil()}poserAllee(){let e=this.allee=this.J.allee(),t=this.J.position(this.J.auj);this.pos=t;let i=t.etat==="ouvert"&&t.jour?(t.semaine-1)*5+t.jour-1:t.etat==="avant"?0:t.etat==="fini"?-1:Math.min(59,t.semaine*5);this.h=i;let n=this.J.duJour();this.scellee=!!(n&&n.tenu&&i>=0&&t.etat==="ouvert"),this.M.setJours(e,i),this.M.descellerPourEdition(this.scellee),this.scellee?(this.M.H=Pn((n.donnees.discipline||{}).note),this.M.emotion("serein",4)):this.M.H=2.9}petit(){return this.M.lw<820}cadre(e){this.forme=e;let t=this.petit();this.M.cadrer(e?t?{x:0,y:-.27,w:.96,h:.36}:{x:.215,y:.015,w:.52,h:.8}:{x:0,y:t?-.06:0,w:.94,h:t?.62:.82}),this.el.classList.toggle("forme",!!e)}plein(e,t=""){let i=Ce(".ji-plein",this.el);i.hidden=!e,i.className="ji-plein "+t,i.innerHTML=e||"",e&&requestAnimationFrame(()=>i.classList.add("vu"))}etape(e){let t=Ce(".ji-etape",this.el);t.innerHTML=e||"",t.scrollTop=0,t.classList.remove("vu"),e&&requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add("vu")))}passer(e){let t=Ce(".ji-passer",this.el);t.hidden=!e,this.surPasser=e||null}seuil(){this.vue="seuil";let e=this.J.d.prenom,t=new Date().getHours(),i=this.pos,n=!Nn("ji_film","");this.etat();let r=i.etat==="ouvert"&&i.jour?`Semaine ${i.semaine}, jour ${i.jour}. Ta bougie t\u2019attend.`:i.etat==="avant"?"D\xE9couvre ton journal avant ta semaine 1.":i.etat==="fini"?"Tes 12 semaines sont termin\xE9es.":"C\u2019est le week-end : les march\xE9s sont ferm\xE9s.";this.plein(`<p class="ji-bonjour">${t>=5&&t<18?"Bonjour":"Bonsoir"}${e?" "+Ee(e):""}</p><h1>Une bougie <em>par jour</em></h1><p class="ji-lead">${this.scellee?"Ta bougie du jour est allum\xE9e.":r}</p><div class="ji-act"><button type="button" class="or" data-a="entrer">Entrer</button>${n?"":'<button type="button" class="lien" data-a="film">Revoir le film</button>'}</div><small>Avec le son, c\u2019est mieux.${this.o.simple?' <button type="button" class="lien" data-a="simple">Version simple, sans 3D</button>':""}</small>`,"seuil"),this.M.dimmer(.62,1.4)}async entrer(e){this.son.ouvrir(),this.son.fx("impact"),this.M.eclair(.3),(e||!Nn("ji_film","")&&!this.rapide)&&(Fi("ji_film","1"),await this.film()),this.versAllee(!0)}async film(){let e=this.M,t=++this.jeton,i=()=>this.jeton===t;this.vue="film",this.etat(),this.plein(""),this.cadre(!1),this.son.ambiance(null);let n=this.allee.map((f,g)=>({etat:"tenu",note:Math.max(1,Math.min(5,Math.round(1.6+g*.055+Math.sin(g*1.9)*1.1)))})),r=!1,a=new Promise(f=>{this.passer(()=>{r=!0,this.son.taire(),this.son.finaleStop(),f()})});await Promise.race([e.noir(1,.35),a]),e.setJours(n,-1),e.uCrete.value=0;for(let f=0;f<bt;f++)e.allume[f]=0,e.allumeV[f]=0;e.u.dim.value=1,e.poser({abs:1,c:[Ye(0),2.4,0],az:.5,el:.03,dist:3.4,l:3,h:3,derive:.6},0),this.son.finale(0,27,.5);let o=await this.son.dire("intro");if(!o||!i())return this._finFilm();e.noir(0,1.2),this.sousTitres(o);let l=0,c=()=>o.temps(),h=f=>{e.allume[f]||(e.allume[f]=1,(f<26||f%3===0)&&this.son.fx("meche",f))};this.auCadre=()=>{let f=c(),g=f<1.5?0:f<8?1+(f-1.5)*1.15:f<14.2?8.5+Math.pow((f-8)/6.2,2.1)*52:61;for(;l<g&&l<bt;)h(l++);f>8&&f<14.3?e.f.uRad.value=this.reduit?0:.5*Math.sin(Math.min(1,(f-8)/6.2)*Math.PI)*.9:e.f.uRad.value*=.9};let u=(async()=>{await e.attendre(1.3),!(!i()||r)&&(e.poser({abs:1,c:[Ye(3),2.5,0],az:.62,el:.05,dist:7.5,l:5,h:4},3.4,De.io),await e.attendre(3.6),!(!i()||r)&&(e.poser({abs:1,c:[Ye(7),2.4,0],az:.95,el:.03,dist:6.2,l:5,h:4},3,De.io),await e.attendre(3.05),!(!i()||r)&&(this.son.fx("souffle"),e.poser({abs:1,c:[Ye(54),3.6,0],az:1.18,el:.02,dist:6,l:5,h:4,roll:-.05},6.1,De.inout5),await e.attendre(6.15),!(!i()||r)&&(this.son.fx("impact"),e.eclair(.55,.8),e.secousse(.12),e.onde(1.2),e.poser({abs:1,c:[Ye(37),2.7,0],az:.86,el:.1,l:this.petit()?11:22,h:9,derive:.5},3.6,De.out),e.anim(3.4,f=>{e.uCrete.value=f},De.io,.6)))))})();await Promise.race([o.fini.then(()=>Tt(500)),a]),this._finFilm(t)}async _finFilm(){let e=this.M;this.passer(null),this.auCadre=null,this.sousTitres(null),e.f.uRad.value=0,e.finir(),await e.noir(1,.5),this.poserAllee(),e.uCrete.value=0}sousTitres(e){let t=Ce(".ji-voixoff",this.el);if(clearInterval(this.zs),t.classList.toggle("vu",!!e),!e)return;let i=[],n=[];e.mots.forEach(([o,l])=>{n.push([o,l]),(/[.?!:]$/.test(o)&&n.length>2||n.length>11&&/,$/.test(o))&&(i.push(n),n=[])}),n.length&&i.push(n);let r=-1,a=()=>{let o=e.temps()+.06,l=0;for(;l<i.length-1&&i[l+1][0][1]<=o;)l++;l!==r&&(r=l,t.innerHTML=i[l].map(([h])=>`<span>${Ee(h.replace(/'/g,"\u2019"))}</span>`).join(" "));let c=t.children;i[l].forEach(([,h],d)=>{c[d]&&c[d].classList.toggle("dit",h<=o)})};a(),this.zs=setInterval(a,60),e.fini.then(()=>{(this.son.voix===null||this.son.voix===void 0)&&(clearInterval(this.zs),setTimeout(()=>{this.son.voix||t.classList.remove("vu")},700))})}versAllee(e){++this.jeton;let t=this.M;this.vue="allee",this.etat(),this.etape(""),this.plein(""),this.feuille(null),this.passer(null),this.son.taire(),this.sousTitres(null),this.auCadre=null,t.montrer(null),t.grave.visible=!1,t.dimmer(1,1.2),t.noir(0,.9),t.f.uGel.value=0,t.tps=1,t.planche.visible=!1,t.f.uRouge.value=0,t.fissurer(0,.4),t.sel=-1,this.poserAllee(),t.niv=this.scellee?0:this.niveau(),this.semV=this.pos.etat==="avant"?1:this.pos.semaine,this.cadre(!1),t.cadrer(this.petit()?{x:0,y:.075,w:.94,h:.42}:{x:0,y:.055,w:.94,h:.82}),this.son.ambiance("calme",.32),this.scellee||t.emotion(this.brouillon()?this.brouillon().D.prep.emotion.mot||"repos":null,3);for(let n=0;n<bt;n++)t.allumeV[n]=e?0:t.allume[n];if(e){let n=t.allume.slice();t.allume.fill(0);let r=n.lastIndexOf(1);for(let a=0;a<=r;a++)t.anim(.01,()=>{},De.lin,.25+a*.045).then(()=>{t.allume[a]=n[a],n[a]&&a%2===0&&this.son.fx("meche",a)})}let i=this.petit()?7.2:18;this.xv=Ye(Math.max(0,this.h<0?59:this.h))-i*.2,t.poser({abs:1,c:[this.xv,this.petit()?2.35:2.9,0],az:-.22,el:.07,l:i,h:this.petit()?8.4:8.6},e?2.6:1.6,De.io),t.anim(2.4,n=>{t.uCrete.value=n},De.io,e?1.2:.2,"crete"),this.panneauAllee()}panneauAllee(){let e=this.J,t=this.pos,i=this.semV,n=e.stats(i),r=e.duJour(),a=e.bilan(i),o=t.etat==="avant",l="",c="";if(this.scellee)l='<button type="button" class="or" data-a="lire-jour">Relire ma page du jour</button><button type="button" class="fil" data-a="remplir">La modifier</button>',c="Ta bougie du jour est allum\xE9e.";else if(t.etat==="weekend")l='<button type="button" class="or" data-a="bilan">Faire le bilan de ma semaine</button>',c=`Prochaine page lundi ${Ln(ir(e.auj,Dn(e.auj)===0?1:8-Dn(e.auj)))}.`;else if(t.etat==="fini")c="Ton graphique est complet.";else if(o)l=`<button type="button" class="or" data-a="remplir">${r?"Reprendre ma page d\u2019essai":"Essayer une page"}</button>`,c=e.debut?`Ton journal d\xE9marre le lundi ${Ln(ir(e.debut,1))}. Cette page ne compte pas.`:"";else{let u=r||this.brouillon();l=`<button type="button" class="or" data-a="remplir">${u?"Reprendre ma bougie du jour":"Ouvrir ma bougie du jour"}</button>`,c=r||u&&u.prepa?"Ta pr\xE9paration est d\xE9j\xE0 pos\xE9e.":u?"Ta page est commenc\xE9e.":"Dix minutes suffisent."}let h=(o||e.essais().length?[0]:[]).concat([...Array(12)].map((u,f)=>f+1)),d=$0(e.auj);this.plein(`<div class="ji-tab"><p class="ji-date">${d}</p><p class="ji-sous">${t.etat==="ouvert"&&t.jour?`Semaine ${t.semaine}, jour ${t.jour}. `:""}${c}</p><div class="ji-act">${l}${t.etat!=="weekend"&&i&&(a||n.tenus)?`<button type="button" class="fil" data-a="bilan">Bilan de la semaine ${i}</button>`:""}</div></div>
      <div class="ji-bas"><div class="ji-sems" role="group" aria-label="Semaine">${h.map(u=>`<button type="button" data-sem="${u}" aria-pressed="${u===i}" ${!o&&u>t.semaine?'class="futur"':""}>${u?"S"+u:"Essai"}</button>`).join("")}</div>
      ${i?`<dl class="ji-chif"><div><dt>Jours tenus</dt><dd>${n.tenus}<small> / 5</small></dd></div><div><dt>Points</dt><dd>${n.points}<small> / 25</small></dd></div><div><dt>Total</dt><dd class="${n.total>0?"pos":n.total<0?"neg":""}">${ei(n.total)}<small> R</small></dd></div><div><dt>Respect du plan</dt><dd>${n.respect==null?"\u2014":n.respect}<small>${n.respect==null?"":" %"}</small></dd></div></dl>`:`<p class="ji-sous">${e.essais().length?e.essais().map((u,f)=>`<button type="button" class="fil pt" data-essai="${f}">Essai ${f+1} \xB7 ${Ln(u.date)}</button>`).join(""):"Aucune page d\u2019essai pour l\u2019instant."}</p>`}
      <p class="ji-aide">Touche une bougie pour relire sa page. Sa hauteur, c\u2019est ta note de discipline.</p></div>`,"allee"),requestAnimationFrame(()=>{let u=Ce('.ji-sems [aria-pressed="true"]',this.el),f=u&&u.parentNode;u&&(f.scrollLeft=u.offsetLeft-f.clientWidth/2+u.clientWidth/2)})}allerSemaine(e){this.semV=e;let t=this.M,i=this.petit()?7:14;e&&(this.xv=(Ye((e-1)*5)+Ye((e-1)*5+4))/2,t.poser({abs:1,c:[this.xv,this.petit()?2.35:2.9,0],az:-.14,el:.07,l:i,h:(this.petit(),8.4)},1.5,De.io),this.son.fx("souffle")),this.panneauAllee()}async lirePage(e,t){let i=this.M,n=t?{j:t,s:0,n:0}:this.allee[e];if(!n.j){let r=n.date;this.dire(e===this.h&&!this.scellee?"C\u2019est la bougie d\u2019aujourd\u2019hui : ouvre-la pour la remplir.":r&&r>this.J.auj?`Cette page s\u2019ouvrira le ${tr[n.n]} ${Ln(r)}.`:"Page close : une page se remplit le jour m\xEAme.");return}this.vue="lecture",this.etat(),this.plein(""),this.son.fx("allume"),t||(i.sel=e,this.lu=e,this.cadre(!1),this.petit()||i.cadrer({x:-.2,y:0,w:.46,h:.8}),i.poser({abs:1,c:[Ye(e),2.45,0],az:.34,el:.04,l:3.4,h:4.4},1.5,De.io)),this.feuille(this.pageHtml(n.j,n))}feuille(e){let t=Ce(".ji-feuille",this.el);if(!e){t.classList.remove("vu"),t.hidden=!0;return}t.hidden=!1,t.innerHTML=e,t.scrollTop=0,requestAnimationFrame(()=>t.classList.add("vu"))}pageHtml(e,t){let i=e.donnees,n=i.prep||{},r=i.bilan||{},a=i.discipline||{},o=g=>g===!0?"oui":g===!1?"non":"\u2014",l=g=>g&&g.mot?Ee(ac[g.mot]||g.mot)+(g.n!==""&&g.n!=null?`, ${g.n} sur 5`:""):"",c=(g,v)=>v?`<div><dt>${g}</dt><dd>${v}</dd></div>`:"",h=this.J.estEssai(e),d=e.date===this.J.auj,u=sr(i).filter(g=>g.actif||g.contexte),f=t&&t.s?(t.s-1)*5+t.n-1:-1;return`<div class="fh"><p>${h?"Page d\u2019essai":`Semaine ${t.s}, jour ${t.n}`} \xB7 ${tr[Dn(e.date)]} ${Ln(e.date)}</p><button type="button" class="x" data-a="fermer" aria-label="Fermer la page">\xD7</button></div><h2>${e.tenu?"Jour <em>tenu</em>":"Jour incomplet"}</h2>
    ${e.commentaire||e.note!==""&&e.note!=null?`<blockquote><p>${Ee(e.commentaire||"")}</p><footer>Cl\xE9ment${e.note!==""&&e.note!=null?`, discipline ${e.note} sur 5`:""}</footer></blockquote>`:""}
    <h3>Ouverture</h3><dl>${c("Mon \xE9tat",l(n.emotion))}${c("Ma fen\xEAtre",n.fenetreDe?`${Qt(n.fenetreDe)} \xE0 ${Qt(n.fenetreA)}`:"")}${c("Annonces",Ee(n.annonces))}${c("Focus",Ee(n.focus))}</dl>
    ${u.map(g=>`<div class="fw"><b>${Ee(g.actif||"Actif sans nom")}</b><dl>${c("Contexte",Ee(g.contexte))}${c("Niveaux",Ee(g.niveaux))}${c("Sc\xE9nario A",g.siA?`Si ${Ee(g.siA)}, alors ${Ee(g.alorsA||"\u2026")}`:"")}${c("Sc\xE9nario B",g.siB?`Si ${Ee(g.siB)}, alors ${Ee(g.alorsB||"\u2026")}`:"")}</dl></div>`).join("")}
    <h3>S\xE9ance</h3>${(i.trades||[]).length?i.trades.map((g,v)=>{let m=g.resultat;return`<div class="fw ft"><b>${v+1}. ${Ee(g.actif||"Trade")}${g.sens?g.sens==="A"?", achat":", vente":""}</b><strong class="${typeof m=="number"?m>0?"pos":m<0?"neg":"":""}">${m==="non pris"?"refus\xE9":typeof m=="number"?ei(m)+" R":"\u2014"}</strong><dl>${c("Heure",g.heure?Qt(g.heure):"")}${c("Niveaux",g.entree!==""&&g.entree!=null?`entr\xE9e ${ci(ft(g.entree),5)}, stop ${ci(ft(g.stop),5)}, objectif ${ci(ft(g.objectif),5)}`:"")}${c("Taille",Ee(g.taille))}${c("Risque",g.risqueEur!==""&&g.risqueEur!=null?ci(ft(g.risqueEur),2)+" \u20AC"+(g.risquePct!==""?`, ${ci(ft(g.risquePct),2)} %`:""):"")}${c("R vis\xE9",g.rVise!==""&&g.rVise!=null?ci(ft(g.rVise),2):"")}${c("Plan respect\xE9",g.plan==null?"":o(g.plan))}${c("\xC9motions",[g.emoAvant,g.emoPendant,g.emoApres].map(l).map((p,b)=>p&&["avant : ","pendant : ","apr\xE8s : "][b]+p).filter(Boolean).join("<br>"))}${c("Argument",Ee(g.extra))}${g.capture?`<div><dt>Capture</dt><dd>${/^https:\/\//.test(g.capture)?`<a href="${Ee(g.capture)}" target="_blank" rel="noopener">Ouvrir la capture</a>`:Ee(g.capture)}</dd></div>`:""}</dl></div>`}).join(""):'<p class="fv">Aucune position ce jour-l\xE0.</p>'}
    <h3>Cl\xF4ture</h3><dl>${c("Observ\xE9",Ee(r.observe))}${c("Bien fait, \xE0 corriger",Ee(r.bienFait))}</dl>${r.lecon?`<p class="flecon">${Ee(r.lecon)}</p>`:""}<dl>${c("Discipline",`pr\xE9paration ${o(a.preparation)}, s\xE9ance conforme ${o(a.conforme)}, d\xE9briefing ${o(a.debrief)}`)}${c("R\xE8gles tenues",typeof a.reglesApplicables=="number"&&a.reglesApplicables?`${ci(a.reglesTenues)} sur ${ci(a.reglesApplicables)}`:"")}${c("Note",a.note!==""&&a.note!=null?`${a.note} sur 5`:"")}${c("D\xE9viation",Ee(a.deviation))}</dl>
    <div class="ff">${d?'<button type="button" class="or" data-a="remplir">Modifier ma page</button>':""}${f>0?'<button type="button" class="fil" data-a="prec">Jour pr\xE9c\xE9dent</button>':""}${f>=0&&f<59?'<button type="button" class="fil" data-a="suiv">Jour suivant</button>':""}</div>`}brouillon(){if(this._br!==void 0)return this._br;let e=null;try{e=JSON.parse(Nn("ji_brouillon","null"))}catch{}return this._br=e&&e.date===this.J.auj&&e.cle===this.cleBr()?e:null,this._br}cleBr(){return(this.J.d.prenom||"")+"|"+(this.J.debut||"")}garder(){clearTimeout(this.zb),this.zb=setTimeout(()=>{this._br={date:this.J.auj,cle:this.cleBr(),D:this.D,choix:this.choix,id:this.id,prepa:this.prepa},Fi("ji_brouillon",JSON.stringify(this._br))},250),this.M.niv=this.niveau(),this.fil()}garderTout(){this.zb&&this.D&&(clearTimeout(this.zb),this.zb=0,this._br={date:this.J.auj,cle:this.cleBr(),D:this.D,choix:this.choix,id:this.id,prepa:this.prepa},Fi("ji_brouillon",JSON.stringify(this._br)))}niveau(){let e=this.D||(this.brouillon()||{}).D||this.J.duJour()&&ar(this.J.duJour().donnees);if(!e)return 0;let t=e.prep,i=e.discipline,n=t.watchlist[0]||{},r=[t.emotion.mot,t.fenetreDe&&t.fenetreA,n.actif,n.siA,t.focus,this.choix||e.trades.length||e.bilan.observe,e.bilan.observe,e.bilan.bienFait,e.bilan.lecon,i.preparation!=null&&i.conforme!=null,i.note!==""];return .02+.95*r.filter(Boolean).length/r.length}remplir(){let e=this.J.position(this.J.auj);if(e.etat==="weekend"||e.etat==="fini"){this.dire(e.etat==="fini"?"Tes 12 semaines sont termin\xE9es : ton journal est complet.":"Le week-end, les march\xE9s sont ferm\xE9s. Ta prochaine page s\u2019ouvre lundi.");return}let t=this.J.duJour(),i=this.brouillon();this.sem=e.etat==="avant"?0:e.semaine,this.jr=e.jour,this.D=i?ar(i.D):t?ar(t.donnees):Ta(),this.choix=i?i.choix:t&&(t.donnees.trades||[]).length?"trade":t&&t.donnees.bilan&&t.donnees.bilan.observe?"rien":"",this.prepa=i?i.prepa:!!t,this.acteVu={};let n=this.scellee;this.scellee=!1,this.M.descellerPourEdition(!1),this.M.H=2.9,this.M.niv=this.niveau(),n&&this.M.eclair(.3),this.feuille(null),this.plein(""),this.M.sel=-1,++this.jeton;let r=this.D,a=r.bilan.observe||n?"observe":this.prepa?"choix":i&&i.id&&i.id!=="sceau"?i.id:"etat";this.vue="page",this.etat(),this.aller(a,1)}liste(){let e=["etat","fenetre"];return this.D.prep.watchlist.forEach((t,i)=>e.push("w"+i+"a","w"+i+"b")),e.push("focus","fin1","choix"),this.D.trades.forEach((t,i)=>["a","b","c","d","e","f","g"].forEach(n=>{(!t.nonPris||"abdg".includes(n))&&e.push("t"+i+n)})),this.D.trades.length&&e.push("encore"),e.push("observe","bien","lecon","discipline","note","sceau"),e}acteDe(e){let t=this.liste(),i=t.indexOf(e);return i<0||i<t.indexOf("choix")?1:i<t.indexOf("observe")?2:3}async aller(e,t=1){let i=this.liste();i.indexOf(e)<0&&(e=i[0]);let n=this.acteDe(e),r=++this.jeton;this.son.taire(),this.M.planche.visible=!1,this.passer(null),this.plein(""),this.id=e,this.fil(),!(t>0&&!this.acteVu[n]&&["etat","choix","observe"].includes(e)&&(this.acteVu[n]=1,await this.acte(n,r),this.jeton!==r))&&(e==="focus"&&t>0&&!this.pauseVue&&!this.rapide&&(this.pauseVue=1,await this.notion("s"+this.sem,r),this.jeton!==r)||(this.vue!=="page"&&(this.vue="page",this.etat()),this.cadre(!0),this.afficher(e),this.garder()))}avancer(e=1){let t=this.liste(),i=t.indexOf(this.id);if(this.son.fx("tic"),e<0&&i<=0){this.versAllee();return}this.aller(t[Math.min(t.length-1,Math.max(0,i+e))],e)}async acte(e,t){let i=this.M,n=["","L\u2019ouverture","La s\xE9ance","La cl\xF4ture"][e],r=["","Avant le march\xE9, il y a toi.","Note ce qui s\u2019est pass\xE9, pas ce que tu aurais voulu.","La s\xE9ance est finie. On regarde \xE0 froid."][e];this.etape(""),this.cadre(!1),i.montrer(null),this.son.ambiance(e===2?"pouls":"calme",e===2?.34:.3,e===2?.8:2),this.vue="acte",this.etat(),this.plein(`<h1>${n}</h1><p>${r}</p>`,"acte a"+e);let a,o=new Promise(l=>{a=l});if(this.passer(()=>{this.son.taire(),a()}),e===2?(this.son.fx("souffle"),this.son.fx("impact"),i.poser({c:[0,1.6,0],az:1.05,el:-.02,l:4,h:4,roll:.05},.01),i.poser({c:[0,1.8,0],az:-.35,el:.05,l:7.5,h:5},2.6,De.expo),i.anim(1.3,l=>{i.f.uRad.value=this.reduit?0:.5*(1-l)},De.out),i.secousse(.08),this.battre(t)):(this.son.fx(e===1?"allume":"descente"),e===1&&!this.D.prep.emotion.mot&&i.emotion("repos",3),i.poser(e===1?{c:[0,3,0],az:.5,el:.03,l:2.6,h:2.6}:{c:[0,1.4,0],az:.4,el:.5,l:9,h:7},0),i.poser({c:[0,1.75,0],az:e===1?.1:-.12,el:.05,l:6.2,h:5.2},4.2,De.out)),this.rapide)await Promise.race([Tt(900),o]);else{let l=await this.son.dire("a"+e);await Promise.race([l?l.fini.then(()=>Tt(350)):Tt(2600),o])}this.jeton===t&&(this.passer(null),this.plein(""))}battre(e){let t=0,i=()=>{this.jeton!==e||t++>4||(this.son.fx("coeur"),this.M.ag=.6,setTimeout(i,620))};setTimeout(i,500)}async notion(e,t){let i=this.M;this.etape(""),this.plein(""),this.vue="pause",this.etat(),this.cadre(!1),this.petit()&&i.cadrer({x:0,y:-.1,w:.97,h:.5}),i.montrer(null),this.son.fx("gel"),i.geler(!0),i.eclair(.22,.5),i.dimmer(.05,1);let n=bu(i,e),r=i.planche;r.visible=!0,r.position.set(i.hero.position.x,i.hero.position.y+1.6,5),n.temps(-1),i.poser({c:[0,1.6,5],az:-.16,el:.02,l:8.6,h:4.7,derive:.8},1.5,De.io);let a,o=new Promise(c=>{a=c});this.passer(()=>{this.son.taire(),a()});let l=await this.son.dire(e);l&&this.jeton===t&&(this.sousTitres(l),this.auCadre=()=>{let c=l.temps();n.temps(c),i.plan.az=-.16+.3*c/l.d},await Promise.race([l.fini.then(()=>Tt(900)),o])),this.auCadre=null,this.sousTitres(null),i.geler(!1),this.son.fx("degel"),i.dimmer(1,.9),this.jeton===t&&this.passer(null),await Promise.race([Tt(260)]),r.visible=!1}afficher(e){let t=this.M,i=this.D,n=i.prep,r=this.J.focus(this.sem),a=(v,m)=>`<h2>${v}</h2>${m?`<p class="ji-s">${m}</p>`:""}`,o=(v="Continuer",m="")=>`<div class="ji-nav"><button type="button" class="or" data-a="suite">${v}</button>${m}<button type="button" class="lien ret" data-a="retour">Retour</button></div>`,l="",c=null,h={c:[0,1.75,0],az:.12,el:.05,l:3.4,h:4.6},d=null;t.fl.ech=1;let u=e.match(/^([wt])(\d+)([a-g])$/),f=(v,m,p,b,_="")=>`<label class="ji-c ${_}"><span>${b}</span><textarea data-f="${v}" rows="2" placeholder="${Ee(p)}">${Ee(m||"")}</textarea></label>`,g=(v,m,p,b,_="")=>`<label class="ji-c"><span>${b}</span><input type="text" data-f="${v}" value="${Ee(m??"")}" placeholder="${Ee(p)}" ${_}></label>`;if(e==="etat")l=a("Comment tu <em>arrives</em> ?","Sois honn\xEAte, la flamme le sera.")+this.emoUI("prep.emotion",n.emotion)+o(),h={c:[0,3.55,0],az:.06,el:.01,l:2.3,h:2.9},t.fl.ech=1.25,c=()=>t.emotion(n.emotion.mot||"repos",n.emotion.n);else if(e==="fenetre")l=a("Ta fen\xEAtre <em>de trading</em>","Fais glisser les deux points sur le cadran, ou choisis tes heures.")+`<div class="ji-duo"><label class="ji-c"><span>De</span><input type="time" id="ji-de" data-f="prep.fenetreDe" value="${Ee(n.fenetreDe)}"></label><label class="ji-c"><span>\xC0</span><input type="time" id="ji-a" data-f="prep.fenetreA" value="${Ee(n.fenetreA)}"></label></div><div class="ji-puces">${[["09:00","11:30"],["14:30","17:00"],["15:30","18:00"]].map(([v,m])=>`<button type="button" data-fen="${v}|${m}">${Qt(v)} \xE0 ${Qt(m)}</button>`).join("")}</div>`+f("prep.annonces",n.annonces,"14 h 30 \xB7 CPI US","Annonces trois \xE9toiles du jour, avec l\u2019heure")+`<div class="ji-puces">${X0.map(([v,m])=>`<button type="button" data-ann="${v} \xB7 ${m}">${m} ${v}</button>`).join("")}<button type="button" data-ann="Aucune annonce trois \xE9toiles">Aucune</button></div><p class="ji-note" id="ji-alerte"></p>`+o(),d="cadran",h={c:[0,.35,.2],az:.2,el:.56,l:8.6,h:7},c=()=>{this.cadran()};else if(u&&u[1]==="w"){let v=+u[2],m=n.watchlist[v],p="prep.watchlist."+v+".";if(u[3]==="a"){let b=[...new Set(this.J.jours.flatMap(_=>sr(_.donnees).map(x=>x.actif)).filter(Boolean))].slice(-4);l=a(v?`Ton actif <em>num\xE9ro ${v+1}</em>`:"Qu\u2019est-ce que tu <em>surveilles</em> ?",v?"":"Trois actifs maximum. Au-del\xE0, tu ne surveilles plus rien.")+`<label class="ji-c gros"><span>L\u2019actif</span><input type="text" data-f="${p}actif" value="${Ee(m.actif)}" placeholder="XAUUSD" autocapitalize="characters" autocomplete="off"></label><div class="ji-puces">${[...new Set([...b,...q0])].slice(0,7).map(_=>`<button type="button" data-val="${p}actif|${Ee(_)}">${Ee(_)}</button>`).join("")}</div>`+f(p+"contexte",m.contexte,v?"unit\xE9 sup\xE9rieure, tendance, phase":"H4 haussier, retracement vers 24 100\u2026","Le contexte : unit\xE9 sup\xE9rieure, tendance, phase")+f(p+"niveaux",m.niveaux,v?"niveau, r\xF4le, invalidation":"24 120, support, invalidation sous 24 090","Les niveaux cl\xE9s : niveau, r\xF4le, invalidation")+o("Continuer",v?`<button type="button" class="lien" data-a="oter-actif" data-i="${v}">Retirer cet actif</button>`:"")}else l=a("Si\u2026 <em>alors</em>",`Deux chemins pour ${Ee(m.actif||"cet actif")}. Tu d\xE9cides maintenant, pas pendant.`)+`<div class="ji-voie va"><b>A</b><div>${g(p+"siA",m.siA,v?"le cas que tu attends":"le prix casse 24 160 en M15","Si")}${g(p+"alorsA",m.alorsA,v?"ton action, ton stop":"j\u2019ach\xE8te le retest, stop 24 120","alors")}</div></div><div class="ji-voie vb"><b>B</b><div>${g(p+"siB",m.siB,v?"sinon, l\u2019autre cas":"le prix rejette 24 210","Si")}${g(p+"alorsB",m.alorsB,"je ne fais rien","alors")}</div></div>`+o("Continuer",n.watchlist.length<oc&&v===n.watchlist.length-1?'<button type="button" class="fil" data-a="plus-actif">Ajouter un actif</button>':"");d="four",h={c:[.1,1.55,0],az:-.1,el:.05,l:8.8,h:4.6},c=()=>{t.fouU.base.uP.value=t.fouU.A.uP.value=t.fouU.B.uP.value=0,t.reglerFourche(v+1+(m.actif||"").length,m.actif),this.voies(v)}}else if(e==="focus")l=`<p class="ji-k">${this.sem?"Focus de la semaine "+this.sem:"Page d\u2019essai"}</p>`+a(Ee(r[1]).replace(/(\S+)$/,"<em>$1</em>"),Ee(r[2]))+f("prep.focus",n.focus,r[3],"Ton engagement pour aujourd\u2019hui","gros")+o("Continuer",'<button type="button" class="lien" data-a="reecouter">R\xE9\xE9couter la notion</button>'),h={c:[0,2.1,0],az:-.3,el:.03,l:3,h:4};else if(e==="fin1")l=a("Ta pr\xE9paration <em>est pos\xE9e</em>","Maintenant, tu peux ouvrir ta plateforme. Reviens apr\xE8s ta s\xE9ance pour la suite.")+`<ul class="ji-res">${this.resumePrep()}</ul><div class="ji-nav"><button type="button" class="or" data-a="poser">Enregistrer, je reviens apr\xE8s ma s\xE9ance</button><button type="button" class="fil" data-a="suite">Ma s\xE9ance est finie, je continue</button><button type="button" class="lien ret" data-a="retour">Retour</button></div>`,h={c:[0,1.75,0],az:.3,el:.06,l:4.6,h:5},c=()=>{this.son.fx("allume"),t.onde(.6,2)};else if(e==="choix")l=a("Que s\u2019est-il <em>pass\xE9</em> ?","Un jour sans trade compte autant, s\u2019il est not\xE9.")+`<div class="ji-choix"><button type="button" data-choix="trade"><b>J\u2019ai trad\xE9</b><span>Une position prise, gagn\xE9e ou perdue</span></button><button type="button" data-choix="refus"><b>J\u2019ai refus\xE9 un setup</b><span>Je l\u2019ai vu, je ne l\u2019ai pas pris</span></button><button type="button" data-choix="rien"><b>J\u2019ai observ\xE9</b><span>Aucune position aujourd\u2019hui</span></button></div>${i.trades.length?`<p class="ji-note">D\xE9j\xE0 not\xE9 : ${i.trades.length} ligne${i.trades.length>1?"s":""}. <button type="button" class="lien" data-a="voir-trades">Les revoir</button></p>`:""}<div class="ji-nav"><button type="button" class="lien ret" data-a="retour">Retour</button></div>`,h={c:[0,1.75,0],az:-.3,el:.04,l:4,h:4.8};else if(u&&u[1]==="t"){let v=+u[2],m=i.trades[v],p="trades."+v+".",b=m.nonPris,_=i.trades.length>1?` <small>${v+1}</small>`:"";if(u[3]==="a"){let x=[...new Set(n.watchlist.map(R=>R.actif).filter(Boolean))];l=a(b?`Le setup <em>refus\xE9</em>${_}`:`Ton <em>trade</em>${_}`)+`<div class="ji-sens"><button type="button" data-sens="A" aria-pressed="${m.sens==="A"}">Achat</button><button type="button" data-sens="V" aria-pressed="${m.sens==="V"}">Vente</button></div><div class="ji-c"><span>Sur quel actif ?</span><div class="ji-puces">${[...x,Sa].map(R=>`<button type="button" data-val="${p}actif|${Ee(R)}" aria-pressed="${m.actif===R}">${Ee(R)}</button>`).join("")}</div></div><label class="ji-c court"><span>\xC0 quelle heure ?</span><input type="time" data-f="${p}heure" value="${Ee(m.heure)}"></label>`+o("Continuer",`<button type="button" class="lien" data-a="oter-trade" data-i="${v}">Retirer</button>`)}else if(u[3]==="b")l=a("Tes <em>niveaux</em>",b?"Facultatif pour un setup refus\xE9.":"Le ratio se dessine pendant que tu \xE9cris.")+`<div class="ji-trio">${g(p+"entree",m.entree,"\u2014","Entr\xE9e",'inputmode="decimal"')}${g(p+"stop",m.stop,"\u2014","Stop",'inputmode="decimal"')}${g(p+"objectif",m.objectif,"\u2014","Objectif",'inputmode="decimal"')}</div><p class="ji-grand" id="ji-rv"></p><p class="ji-note" id="ji-inc"></p>${g(p+"taille",m.taille,"1 \u20AC/pt","Taille : lots, parts")}`+o();else if(u[3]==="c")l=a("Combien tu as <em>risqu\xE9</em> ?","C\u2019est ton R : ce que tu perds si le stop est touch\xE9.")+`<div class="ji-duo">${g(p+"risqueEur",m.risqueEur,"30","Risque, en euros",'inputmode="decimal"')}<label class="ji-c"><span>Mon capital</span><input type="text" id="ji-cap" inputmode="decimal" value="${Ee(this.cap)}" placeholder="10 000 \u20AC"></label></div><p class="ji-grand" id="ji-pct"></p><p class="ji-note" id="ji-pctn"></p>`+o();else if(u[3]==="d")this.mom=b?0:(this.mom||0)%3,l=a(b?"Ce que tu <em>ressentais</em>":"Trois <em>flammes</em>",b?"Au moment de dire non.":"Avant, pendant, apr\xE8s. Touche une \xE9motion, puis son intensit\xE9.")+(b?"":`<div class="ji-mom">${["Avant","Pendant","Apr\xE8s"].map((x,R)=>`<button type="button" data-mom="${R}" aria-pressed="${R===this.mom}">${x}<i>${Ee(this.motMom(m,R))}</i></button>`).join("")}</div>`)+`<div id="ji-emoz">${this.emoUI(p+["emoAvant","emoPendant","emoApres"][this.mom],m[["emoAvant","emoPendant","emoApres"][this.mom]])}</div>`+o(),d=b?null:"trois",h=b?{c:[0,3.55,0],az:.06,el:.01,l:2.3,h:2.9}:{abs:1,c:[Ye(t.h),1.95,2.6],az:0,el:.02,l:5,h:3.3},c=()=>{this.trois(v),b&&t.emotion(m.emoAvant.mot||"repos",m.emoAvant.n)};else if(u[3]==="e"){let x=ft(m.resultat);l=a("Le <em>r\xE9sultat</em>","En R, pas en euros.")+`<p class="ji-grand" id="ji-r">${x==null?"\u2014":ei(x)+" R"}</p><input type="range" id="ji-rr" min="-3" max="8" step="0.25" value="${x==null?0:Math.max(-3,Math.min(8,x))}" aria-label="R\xE9sultat en R"><div class="ji-ech"><span>\u22123 R</span><span>0</span><span>+8 R</span></div><div class="ji-puces">${[-1,0,1,2,3].map(R=>`<button type="button" data-r="${R}">${R?ei(R)+" R":"\xC0 z\xE9ro"}</button>`).join("")}</div>${g(p+"resultat",m.resultat,"+2 ou \u22121","Ou \xE9cris-le",'inputmode="text"')}`+o(),c=()=>{x!=null?t.tirer(x):(t.com.visible=!1,t.traj&&(t.traj.visible=!1))}}else u[3]==="f"?(l=a("Plan <em>respect\xE9</em> ?","La seule question qui compte vraiment.")+`<div class="ji-plan"><button type="button" data-plan="oui" aria-pressed="${m.plan===!0}">Oui</button><button type="button" data-plan="non" aria-pressed="${m.plan===!1}">Non</button></div><div class="ji-nav"><button type="button" class="lien" data-a="suite">Plus tard</button><button type="button" class="lien ret" data-a="retour">Retour</button></div>`,h={c:[0,1.6,0],az:0,el:.02,l:2.6,h:4},c=()=>{this.son.baisser(!0),this.battre(this.jeton)}):(l=a("Ton <em>argument</em>",this.sem?`Focus de la semaine : ${Ee(r[1])}`:"")+f(p+"extra",m.extra,"Ex. : 4 confluences sur 8, rejet de l\u2019OB H1","Confluence, check-list, biais\u2026","gros")+`<div class="ji-c ji-capt" data-k="${p}capture"><span>Ta capture : lien TradingView ou image</span><input type="text" data-f="${p}capture" value="${Ee(m.capture)}" placeholder="https://www.tradingview.com/x/\u2026"><div class="ji-puces"><button type="button" data-a="cap-choisir">Importer une image</button></div><input type="file" accept="image/png,image/jpeg,image/webp" hidden><p class="ji-note" aria-live="polite"></p><img alt="Ta capture" hidden></div>`+o(),h={c:[0,2.2,0],az:-.35,el:.04,l:3,h:4});if("abce".includes(u[3])){d="banc",h={c:[1.35,u[3]==="e"?1.9:1.75,0],az:-.24,el:.05,l:7.2,h:5};let x=c;c=()=>{this.banc(v),x&&x()}}}else if(e==="encore")l=a("Un <em>autre</em> ?",`${i.trades.length} ligne${i.trades.length>1?"s":""} not\xE9e${i.trades.length>1?"s":""}, setups refus\xE9s compris.`)+`<ul class="ji-res">${i.trades.map((v,m)=>`<li><button type="button" data-aller="t${m}a"><b>${Ee(v.actif||"Trade "+(m+1))}</b> ${v.nonPris?"refus\xE9":ft(v.resultat)==null?"sans r\xE9sultat":ei(ft(v.resultat))+" R"}${v.plan===!1?", hors plan":""}</button></li>`).join("")}</ul><div class="ji-nav"><button type="button" class="or" data-a="suite">Passer \xE0 la cl\xF4ture</button>${i.trades.length<wa?'<button type="button" class="fil" data-choix="trade">Ajouter un trade</button><button type="button" class="fil" data-choix="refus">Un setup refus\xE9</button>':""}<button type="button" class="lien ret" data-a="retour">Retour</button></div>`,h={c:[0,1.75,0],az:.25,el:.05,l:4,h:4.8};else if(e==="observe")l=a("Qu\u2019as-tu <em>vu</em> aujourd\u2019hui ?","Ce que tu as trad\xE9 ou observ\xE9. C\u2019est ce qui fait compter ta journ\xE9e.")+f("bilan.observe",i.bilan.observe,"Raconte la s\xE9ance comme \xE0 quelqu\u2019un qui n\u2019\xE9tait pas l\xE0.","Ta s\xE9ance","gros")+o(),h={c:[0,2.7,0],az:.28,el:.04,l:2.7,h:3.8};else if(e==="bien")l=a("Une fiert\xE9, <em>un r\xE9glage</em>","Ce que tu as bien fait. Ce que tu corriges demain.")+f("bilan.bienFait",i.bilan.bienFait,"Bien fait : \u2026 Demain : \u2026","En deux phrases","gros")+o(),h={c:[0,2.5,0],az:-.3,el:.03,l:2.7,h:3.8};else if(e==="lecon")l=a("Ta le\xE7on, <em>en une phrase</em>","Elle sera grav\xE9e sur ta bougie.")+f("bilan.lecon",i.bilan.lecon,"Une phrase que tu relirais avant ta prochaine s\xE9ance.","Ma le\xE7on du jour","lecon")+o("Graver"),h={c:[0,1.55,0],az:.02,el:.01,l:1.9,h:3.3},c=()=>{i.bilan.lecon&&t.graver(i.bilan.lecon,null)};else if(e==="discipline"){let v=i.discipline,m=(b,_)=>`<div class="ji-lig"><span>${_}</span><div class="ji-on" data-on="discipline.${b}"><button type="button" data-v="1" aria-pressed="${v[b]===!0}">Oui</button><button type="button" data-v="0" aria-pressed="${v[b]===!1}">Non</button></div></div>`,p=(b,_)=>`<div class="ji-lig"><span>${_}</span><div class="ji-pas" data-pas="discipline.${b}"><button type="button" data-n="-1" aria-label="Moins">\u2212</button><b>${v[b]===""?"\u2014":v[b]}</b><button type="button" data-n="1" aria-label="Plus">+</button></div></div>`;l=a("Tes <em>sceaux</em>","Trois questions, sans n\xE9gocier.")+m("preparation","Pr\xE9paration faite")+m("conforme","S\xE9ance conforme au plan")+m("debrief","D\xE9briefing fait")+p("reglesApplicables","R\xE8gles de ma routine, aujourd\u2019hui")+p("reglesTenues","R\xE8gles tenues")+'<p class="ji-note" id="ji-regles"></p>'+g("discipline.deviation",v.deviation,"une notification, un tweet, l\u2019ennui\u2026","Ce qui m\u2019a fait d\xE9vier, s\u2019il y a lieu")+o(),h={c:[0,1.5,0],az:-.2,el:.1,l:3.4,h:4.6},c=()=>this.regles()}else if(e==="note")l=a("Jusqu\u2019o\xF9 monte <em>ta bougie</em> ?","Ta note de discipline. Tire la bougie vers le haut, ou touche un chiffre.")+`<div class="ji-notes">${[0,1,2,3,4,5].map(v=>`<button type="button" data-note="${v}" aria-pressed="${i.discipline.note===v}">${v}</button>`).join("")}</div><p class="ji-note" id="ji-noten"></p>`+o(),h={c:[0,1.75,0],az:.1,el:.03,l:3,h:4.9},c=()=>this.noter(i.discipline.note,!0);else if(e==="sceau"){let v=[["Ce que j\u2019ai trad\xE9 ou observ\xE9",!!i.bilan.observe.trim(),"observe"],["Une ligne de bilan",!!(i.bilan.lecon.trim()||i.bilan.bienFait.trim()),"bien"],["Le focus de la semaine",!!i.prep.focus.trim(),"focus"]],m=cc(i);l=a(m?"Scelle <em>ta journ\xE9e</em>":"Il manque <em>une ligne</em>",m?"Maintiens appuy\xE9 jusqu\u2019\xE0 ce que la m\xE8che prenne.":"Pour que ton jour compte, remplis ce que tu as observ\xE9 et une ligne de bilan.")+`<ul class="ji-coches">${v.map(([p,b,_])=>`<li class="${b?"ok":""}">${b?p:`<button type="button" data-aller="${_}">${p}</button>`}</li>`).join("")}</ul><div class="ji-nav">${m?'<button type="button" class="ji-sceller" id="ji-sceller"><i></i><span>Maintiens pour sceller</span></button>':'<button type="button" class="or" data-aller="'+(v[0][1]?"bien":"observe")+'">Compl\xE9ter ma page</button><button type="button" class="fil" data-a="enreg">Enregistrer sans sceller</button>'}<button type="button" class="lien ret" data-a="retour">Retour</button></div>`,h={c:[0,1.7,0],az:.16,el:.04,l:3.6,h:5}}this.etape(l),t.montrer(d),t.grave.visible=e==="lecon"&&!!i.bilan.lecon,u&&u[3]==="f"||(t.fissurer(0,.8),t.f.uRouge.value=0,this.son.voix||this.son.baisser(!1)),t.H=e==="note"||e==="sceau"?Pn(i.discipline.note):2.9,e!=="etat"&&!(u&&u[3]==="d")&&t.emotion(n.emotion.mot||"repos",n.emotion.mot?n.emotion.n:2),t.poser(h,this.rapide?.8:1.5,De.io),c&&c(),this.id=e,this.fil(),!this.petit()&&!this.o.test&&setTimeout(()=>{let v=Ce(".ji-etape textarea,.ji-etape input[type=text]",this.el);v&&this.id===e&&!v.value&&v.focus({preventScroll:!0})},700)}emoUI(e,t){return`<div class="ji-emo" data-emo="${e}"><div class="ji-puces">${Ma.map(i=>`<button type="button" data-mot="${i}" aria-pressed="${t.mot===i}" style="--c:${Cu[i]}">${Tu[i]}</button>`).join("")}</div><p class="ji-mot">${t.mot?Au[t.mot]:cn}</p><div class="ji-int" ${t.mot?"":"data-att"}><span>Intensit\xE9</span>${[0,1,2,3,4,5].map(i=>`<button type="button" data-n="${i}" aria-pressed="${t.n===i}">${i}</button>`).join("")}</div></div>`}motMom(e,t){let i=e[["emoAvant","emoPendant","emoApres"][t]];return i.mot?i.mot+(i.n!==""?" "+i.n:""):""}resumePrep(){let e=this.D.prep,t=[];return e.emotion.mot&&t.push(["etat","\xC9tat",e.emotion.mot+(e.emotion.n!==""?`, ${e.emotion.n} sur 5`:"")]),e.fenetreDe&&e.fenetreA&&t.push(["fenetre","Fen\xEAtre",`${Qt(e.fenetreDe)} \xE0 ${Qt(e.fenetreA)}`]),e.watchlist.forEach((i,n)=>{i.actif&&t.push(["w"+n+"a","Actif",i.actif+(i.siA?", sc\xE9nario A pr\xEAt":", sans sc\xE9nario")])}),e.focus&&t.push(["focus","Focus",e.focus]),t.length?t.map(([i,n,r])=>`<li><button type="button" data-aller="${i}"><span>${n}</span> ${Ee(r)}</button></li>`).join(""):"<li>Rien de not\xE9 pour l\u2019instant.</li>"}cadran(){let e=this.D.prep,t=Un(e.fenetreDe),i=Un(e.fenetreA),n=hc(e.annonces,t,i);this.M.reglerCadran(t,i,n);let r=n.filter(l=>l.dedans),a=Ce("#ji-alerte",this.el);a&&(a.className="ji-note"+(r.length?" al":""),a.textContent=r.length?`${r.map(l=>l.t).join(", ")} : c\u2019est dans ta fen\xEAtre. D\xE9cide maintenant de ce que tu feras.`:n.length?"Aucune annonce dans ta fen\xEAtre.":cn);let o=r.length?1:0;o&&!this.alCad&&this.son.fx("coeur"),this.alCad=o}voies(e){let t=this.D.prep.watchlist[e];this.M.kA=t.siA?t.alorsA?1:.55:0,this.M.kB=t.siB?t.alorsB?1:.55:0}banc(e){let t=this.D.trades[e],i=Aa(t,this.cap),n=ft(t.entree),r=ft(t.stop),a=ft(t.objectif);this.M.reglerBanc({sens:t.sens==="V"?-1:1,rv:i.rv||0,alerte:i.pct>1});let o=Ce("#ji-rv",this.el),l=Ce("#ji-inc",this.el),c=Ce("#ji-pct",this.el),h=Ce("#ji-pctn",this.el);if(o&&(o.innerHTML=i.rv?`1<small> pour </small>${ci(i.rv,2)}`:cn),l){let d="";n!=null&&r!=null&&t.sens&&(t.sens==="A"?r>=n:r<=n)?d=`Pour ${t.sens==="A"?"un achat, le stop est sous":"une vente, le stop est au-dessus de"} l\u2019entr\xE9e.`:n!=null&&a!=null&&t.sens&&(t.sens==="A"?a<=n:a>=n)&&(d=`Pour ${t.sens==="A"?"un achat, l\u2019objectif est au-dessus de":"une vente, l\u2019objectif est sous"} l\u2019entr\xE9e.`),l.textContent=d||cn,l.className="ji-note"+(d?" al":"")}c&&(c.innerHTML=i.pct!=null?`${ci(i.pct,2)}<small> % du capital</small>`:cn,c.classList.toggle("neg",i.pct>1),h.textContent=i.pct==null?cn:i.pct>1?"Au-dessus de 1 %. Une s\xE9rie de pertes ferait vite mal.":"Dans la limite de 1 %.",h.className="ji-note"+(i.pct>1?" al":""),i.pct>1&&!this.alP&&(this.son.fx("coeur"),this.M.secousse(.04)),this.alP=i.pct>1)}trois(e){let t=this.D.trades[e];["emoAvant","emoPendant","emoApres"].forEach((i,n)=>this.M.troisFlammes(n,t[i].mot,t[i].n))}regles(){let e=this.D.discipline,t=ft(e.reglesApplicables),i=ft(e.reglesTenues),n=Ce("#ji-regles",this.el);n&&(n.textContent=t&&i!=null?`${Math.round(100*i/t)} % de tes r\xE8gles tenues.`:cn)}noter(e,t){if(!t){if(this.D.discipline.note===e)return;this.D.discipline.note=e,this.son.fx("meche",e*2),this.M.goutte(),this.garder()}this.M.H=Pn(e),Ni("[data-note]",this.el).forEach(n=>n.setAttribute("aria-pressed",String(+n.dataset.note===e)));let i=Ce("#ji-noten",this.el);i&&(i.textContent=e===""?"Un trade perdant peut valoir 5. Un gagnant pris au hasard vaut 0.":["Rien tenu aujourd\u2019hui. L\u2019\xE9crire, c\u2019est d\xE9j\xE0 reprendre la main.","Une r\xE8gle tenue sur beaucoup d\u2019autres.","La moiti\xE9 du chemin, \xE0 peine.","Correct, avec des \xE9carts que tu connais.","Solide. Un d\xE9tail a gliss\xE9.","Tu as fait ce que tu avais dit."][e])}async verdict(e){let t=+this.id.match(/\d+/)[0],i=this.D.trades[t],n=this.M,r=++this.jeton,a=ft(i.resultat);i.plan=e,this.garder();let o=a==null||a===0?null:"v_"+(a>0?"g":"p")+(e?"p":"h"),l={v_gp:["Gagn\xE9, dans le plan","Retiens surtout comment tu l\u2019as pris."],v_pp:["Perdu, mais ex\xE9cut\xE9","C\u2019est un bon trade."],v_gh:["Gagn\xE9, mais hors plan","M\xE9fie-toi de celui-l\xE0."],v_ph:["Perdu, et hors plan","Tu viens d\u2019\xE9crire ta prochaine r\xE8gle."]}[o]||(e?["Dans le plan","C\u2019est ce qui se r\xE9p\xE8te."]:["Hors plan","L\u2019\xE9crire, c\u2019est d\xE9j\xE0 le corriger."]);if(this.etape(""),this.cadre(!1),this.vue="verdict",this.etat(),this.son.baisser(!1),n.poser({c:[0,1.7,0],az:e?.1:-.08,el:.02,l:3.6,h:4.6},.5,De.expo),await Tt(180),e){this.son.fx("oui"),n.eclair(.7,.9),n.onde(1.3,2.2),n.goutte(),n.emotion("serein",5),n.fl.ech=1.3;let u=n.hero.position;n.jaillir(700,()=>{let f=Math.random()*6.28,g=1+Math.random()*3.4;return{p:[u.x,u.y+Math.random()*n.H,0],v:[Math.cos(f)*g,Math.random()*3.6,Math.sin(f)*g],vie:1+Math.random()*1.6,s:.022,g:-1.8,c:[2.1,1.2,.42]}})}else this.son.fx("non"),n.secousse(.22),n.fissurer(1,.7),n.f.uCA.value=.06,n.anim(1.2,u=>{n.f.uCA.value=.06*(1-u),n.f.uRouge.value=.7*(1-u)},De.out),n.emotion("col\xE8re",3);this.plein(`<h1 class="${e?"":"rouge"}">${l[0]}</h1><p>${l[1]}</p>`,"verdict");let c,h=new Promise(u=>{c=u});this.passer(()=>{this.son.taire(),c()});let d=null;o&&!this.rapide&&(d=await this.son.dire(o)),await Promise.race([d?d.fini.then(()=>Tt(700)):Tt(this.rapide?1100:2400),h]),this.jeton===r&&(this.passer(null),this.plein(""),n.fissurer(0,1.4),this.aller(this.liste()[this.liste().indexOf(this.id)+1],1))}async enregistrer(){let e=await this.pont.api("journalJour",{semaine:this.sem,jour:this.jr,donnees:lc(this.D,this.cap)});return e&&e.ok?(this.J.poser(e.journal),!0):(this.dire(e&&e.erreur||"Connexion impossible. Ta page est gard\xE9e ici, r\xE9essaie.",!0),!1)}async poser(){let e=Ce('[data-a="poser"]',this.el);if(e&&(e.disabled=!0,e.textContent="Enregistrement\u2026"),!await this.enregistrer()){e&&(e.disabled=!1,e.textContent="R\xE9essayer");return}this.prepa=!0,this.garder();let i=++this.jeton;this.etape(""),this.cadre(!1),this.vue="verdict",this.etat(),this.son.fx("oui"),this.M.onde(1,2.4),this.M.eclair(.35),this.M.poser({c:[0,1.7,0],az:-.2,el:.06,l:6,h:5},2.4),this.plein("<h1>Pr\xE9paration <em>pos\xE9e</em></h1><p>Reviens apr\xE8s ta s\xE9ance.</p>","verdict");let n=this.rapide?null:await this.son.dire("prep");await(n?n.fini.then(()=>Tt(500)):Tt(1500)),this.jeton===i&&this.versAllee()}presser(e){if(this.pr)return;let t=this.M,i=1.5,n=performance.now();this.son.charge(!0),e.classList.add("on"),this.pr={b:e};let r=()=>{if(!this.pr)return;let a=Math.min(1,(performance.now()-n)/1e3/i);e.style.setProperty("--k",a),t.charge(a),t.plan.dist*=1-.0016,a>=1?(this.pr=null,this.son.charge(!1),this.sceller()):this.pr.r=requestAnimationFrame(r)};r()}relacher(){if(!this.pr)return;let e=this.pr.b;cancelAnimationFrame(this.pr.r),this.pr=null,e.classList.remove("on"),e.style.setProperty("--k",0),this.son.charge(!1),this.M.charge(0),this.M.f.uCA.value=0}async sceller(){let e=this.M,t=++this.jeton,i=this.D.discipline.note;this.vue="film",this.etat(),this.etape(""),this.cadre(!1),this.son.ambiance(null,0,.3),this.son.finale(14.15,24,.7),this.son.fx("impact"),this.son.fx("allume"),e.nivC=0,e.sceller(i),e.poser({c:[0,1.9,0],az:.05,el:.05,l:6,h:6},1.1,De.expo);let n=this.enregistrer(),r,a=new Promise(v=>{r=v});await Tt(1500),this.passer(()=>{this.son.taire(),r()});let o=await n;if(this.jeton!==t)return;if(!o){this.passer(null),e.descellerPourEdition(!1),this.son.finaleStop(),this.vue="page",this.aller("sceau",1);return}let l=this.J.stats(this.sem),c=this.sem,h=this.h;clearTimeout(this.zb),this.zb=0,this._br=null,Fi("ji_brouillon",""),this.D=null,this.pauseVue=0;let d=this.J.allee();this.allee=d,this.scellee=!0,e.jours=d;let u=e.allume.slice();this.plein(`<h1>Ta bougie <em>est allum\xE9e</em></h1><p>${c?`Semaine ${c}, jour ${this.jr}`:"Page d\u2019essai"}</p>`,"verdict haut");let f=this.rapide?null:this.son.dire("scelle"),g=async()=>{if(await e.attendre(1.2),this.jeton!==t)return;if(c&&h>2){this.son.fx("souffle");let m=[...e.allume];for(let b=0;b<h;b++)e.allume[b]=0;e.poser({abs:1,c:[Ye(0),2.4,0],az:1.12,el:.03,dist:6,l:5,h:4,roll:.04},.01),e.anim(.5,b=>{e.f.uRad.value=this.reduit?0:.5*b});let p=Math.min(3.4,1.2+h*.06);e.poser({abs:1,c:[Ye(h),2.6,0],az:1.05,el:.04,dist:6.4,l:5,h:4},p,De.io);for(let b=0;b<h;b++)e.anim(.01,()=>{},De.lin,p*.85*b/h).then(()=>{e.allume[b]=m[b],m[b]&&this.son.fx("meche",b)});if(e.anim(p,b=>{e.f.uRad.value=this.reduit?0:.5*Math.sin(Math.PI*b)},De.lin),await e.attendre(p+.1),this.jeton!==t)return;for(let b=0;b<h;b++)e.allume[b]=m[b]}e.f.uRad.value=0,e.setJours(d,h),e.descellerPourEdition(!0),e.uCrete.value=0;let v=Math.max(12,Math.min(Ye(h)+5,this.petit()?15:34));e.poser({abs:1,c:[Ye(h)-v*.36,2.5,0],az:-.2,el:.08,l:v,h:7.5},2.4,De.out),e.anim(2.2,m=>{e.uCrete.value=m},De.io,.2)};if(await Promise.race([Promise.all([g(),f?f.then(v=>v&&v.fini):Tt(1200)]),a]),this.jeton===t){if(e.finir(),e.f.uRad.value=0,e.jours!==d&&e.setJours(d,h),this.passer(null),!c){await Tt(600),this.versAllee();return}this.vue="fin",this.etat(),this.semV=c,e.cadrer({x:0,y:this.petit()?.24:.21,w:.96,h:.5}),this.plein(`<h1>${l.tenus===5?"Semaine <em>compl\xE8te</em>":"Un jour <em>de plus</em>"}</h1><div class="ji-5">${[1,2,3,4,5].map(v=>{let m=this.J.jour(c,v);return`<i class="${m&&m.tenu?"ok":""}"></i>`}).join("")}</div><dl class="ji-chif"><div><dt>Jours tenus</dt><dd>${l.tenus}<small> / 5</small></dd></div><div><dt>Points</dt><dd>${l.points}<small> / 25</small></dd></div><div><dt>Ma note</dt><dd>${i===""?"\u2014":i}<small>${i===""?"":" / 5"}</small></dd></div></dl><p class="ji-lead">Ta page est envoy\xE9e \xE0 Cl\xE9ment.</p><div class="ji-act"><button type="button" class="or" data-a="allee">Voir mon graphique</button></div>`,"fin")}}bilan(){let e=this.semV||this.pos.semaine;if(!e)return;++this.jeton;let t=this.J.bilan(e),i=t&&t.donnees||{};this.B={reels:"",demo:"",papier:"",emotionHorsPlan:"",seuil:"",biais:"",regle:"",amelioration:"",retenu:"",...i};try{Object.assign(this.B,JSON.parse(Nn("ji_bilan_"+e,"{}")))}catch{}this.bs=e,this.bi=0,this.vue="bilan",this.etat(),this.plein(""),this.M.sel=-1,this.son.ambiance("calme",.3),this.ecranBilan()}ecranBilan(){let e=this.bs,t=this.J.stats(e),i=this.J.bilan(e),n=this.B,r=this.bi,a=this.M,o=(f="Continuer")=>`<div class="ji-nav"><button type="button" class="or" data-a="b-suite">${f}</button><button type="button" class="lien ret" data-a="b-retour">Retour</button></div>`,l=(f,g,v="")=>`<div><dt>${f}</dt><dd class="${v}">${g}</dd></div>`,c=(f,g,v,m)=>`<label class="ji-c ${m||""}"><span>${g}</span>${m?`<textarea data-b="${f}" rows="2" placeholder="${Ee(v)}">${Ee(n[f]||"")}</textarea>`:`<input type="text" data-b="${f}" value="${Ee(n[f]||"")}" placeholder="${Ee(v)}">`}</label>`,h=(Ye((e-1)*5)+Ye((e-1)*5+4))/2,d;r===0?d=`<h2>Ta semaine ${e}, <em>\xE0 froid</em></h2>${i&&i.commentaire?`<blockquote><p>${Ee(i.commentaire)}</p><footer>Cl\xE9ment</footer></blockquote>`:""}<dl class="ji-grille">${l("Jours tenus",`${t.tenus}<small> / 5</small>`)}${l("Points",`${t.points}<small> / 25</small>`)}${l("Total",`${ei(t.total)}<small> R</small>`,t.total>0?"pos":t.total<0?"neg":"")}${l("Esp\xE9rance",t.esperance==null?"\u2014":`${ei(t.esperance)}<small> R</small>`)}${l("Gagnants, perdants, z\xE9ro",`${t.gagnants}<small> \xB7 </small>${t.perdants}<small> \xB7 </small>${t.zero}`)}${l("Refus\xE9s",t.refuses)}${l("Plus forte baisse",`${t.baisse?"\u2212"+ci(t.baisse,2):0}<small> R</small>`)}${l("R\xE8gles tenues",t.respect==null?"\u2014":`${t.respect}<small> %</small>`)}</dl><div class="ji-duel"><div style="--v:${Math.min(1,Math.abs(t.rConf)/Math.max(1,Math.abs(t.rConf),Math.abs(t.rHors)))}"><b class="${t.rConf>=0?"pos":"neg"}">${ei(t.rConf)} R</b><i></i><span>dans le plan</span></div><div style="--v:${Math.min(1,Math.abs(t.rHors)/Math.max(1,Math.abs(t.rConf),Math.abs(t.rHors)))}"><b class="${t.rHors>=0?"pos":"neg"}">${ei(t.rHors)} R</b><i></i><span>hors plan</span></div></div><p class="ji-note">Sur une semaine, l\u2019esp\xE9rance est un diagnostic, pas une preuve. Compare surtout ces deux barres.</p>`+o():r===1?d=`<h2>D\u2019o\xF9 viennent <em>tes trades</em> ?</h2>${[["reels","R\xE9els"],["demo","En d\xE9mo"],["papier","Sur papier"]].map(([f,g])=>`<div class="ji-lig"><span>${g}</span><div class="ji-pas" data-pasb="${f}"><button type="button" data-n="-1" aria-label="Moins">\u2212</button><b>${n[f]===""?0:n[f]}</b><button type="button" data-n="1" aria-label="Plus">+</button></div></div>`).join("")}`+o():r===2?d=`<h2>L\u2019\xE9motion qui te <em>fait d\xE9vier</em></h2><p class="ji-s">La plus fr\xE9quente avant tes trades hors plan.</p><div class="ji-emo" data-emob><div class="ji-puces">${Ma.map(f=>`<button type="button" data-mot="${f}" aria-pressed="${n.emotionHorsPlan===f}" style="--c:${Cu[f]}">${Tu[f]}</button>`).join("")}</div><div class="ji-int"><span>Ton seuil</span>${[0,1,2,3,4,5].map(f=>`<button type="button" data-n="${f}" aria-pressed="${n.seuil===f}">${f}</button>`).join("")}</div></div><p class="ji-note">Le seuil : l\u2019intensit\xE9 \xE0 partir de laquelle tu t\u2019\xE9cartes de ton plan.</p>`+o():r===3?d=`<h2>Ton biais, <em>ta r\xE8gle</em></h2>${c("biais","Le biais rep\xE9r\xE9 cette semaine","confirmation, r\xE9cence, ou aucun")}${c("regle","Ma r\xE8gle personnelle","\xAB \xE0 4 sur 5, je ne trade pas \xBB")}`+o():d=`<h2>Une seule <em>am\xE9lioration</em></h2><p class="ji-s">\xC9crite comme une r\xE8gle.</p>${c("amelioration","La semaine prochaine","Je ne trade plus pendant les annonces trois \xE9toiles.","gros")}${i&&i.commentaire?c("retenu","Ce que je retiens du retour de Cl\xE9ment","","zone"):""}`+o(i?"Mettre \xE0 jour mon bilan":"Envoyer mon bilan"),this.cadre(!0),this.etape(d);let u=[{az:-.12,l:7.4},{az:.3,l:6},{az:0,l:3.4},{az:-.4,l:6},{az:.1,l:7}][r];a.montrer(null),a.poser({abs:1,c:[h,2.3,0],el:.06,h:5,...u},1.5,De.io),this.fil()}async bilanSuite(){if(this.bi<4){this.bi++,this.son.fx("tic"),this.ecranBilan();return}let e=Ce('[data-a="b-suite"]',this.el);e.disabled=!0;let t={...this.B};["reels","demo","papier"].forEach(r=>{t[r]=parseInt(t[r],10)||0});let i=await this.pont.api("journalBilan",{semaine:this.bs,donnees:t});if(!i||!i.ok){e.disabled=!1,this.dire(i&&i.erreur||"Connexion impossible. R\xE9essaie.",!0);return}this.J.poser(i.journal),Fi("ji_bilan_"+this.bs,"{}"),this.son.fx("oui"),this.M.eclair(.4),this.dire(i.info||"Bilan envoy\xE9 \xE0 Cl\xE9ment.");let n=this.bs;this.versAllee(),n!==this.pos.semaine&&this.allerSemaine(n)}etat(){this.el.dataset.vue=this.vue,this.maj(),this.fil(),this._decorAllee()}_decorAllee(){let e=["seuil","film","allee","fin","lecture","bilan"].includes(this.vue);if(this.M.semG.visible=e&&this.vue!=="seuil",!e){this.M.couper("crete");let t=this.M.uCrete.value;t>0&&this.M.anim(.5,i=>{this.M.uCrete.value=t*(1-i)},De.io,0,"crete")}}maj(){let e=Ce('[data-a="son"]',this.el);e.setAttribute("aria-pressed",String(this.son.on)),e.setAttribute("aria-label",this.son.on?"Couper le son":"Activer le son");let t=Ce('[data-a="rythme"]',this.el);t.setAttribute("aria-pressed",String(this.rapide)),t.setAttribute("aria-label",this.rapide?"Revenir au rythme immersif":"Passer en rythme rapide")}fil(){let e=Ce(".ji-fil",this.el);if(!(["page","acte","pause","verdict"].includes(this.vue)&&this.D)){e.innerHTML="";return}let i=this.liste(),n=i.indexOf(this.id),r=i.indexOf("choix"),a=i.indexOf("observe"),o=this.acteDe(this.id),l=[[0,r],[r,a],[a,i.length]],c=["Ouverture","S\xE9ance","Cl\xF4ture"].map((h,d)=>{let[u,f]=l[d],g=Math.max(0,Math.min(1,(n-u+(n>=u?1:0))/(f-u)));return`<button type="button" data-aller="${["etat","choix","observe"][d]}" aria-current="${o===d+1}" style="--k:${g.toFixed(3)}"><span>${h}</span></button>`}).join("");e.children.length===3?Ni("button",e).forEach((h,d)=>{let u=c.match(/--k:([\d.]+)/g)[d].slice(4);h.style.setProperty("--k",u),h.setAttribute("aria-current",String(o===d+1))}):e.innerHTML=c}recap(){if(!this.D)return;let e=this.D,t=e.prep,i=e.discipline,n=(a,o,l)=>`<li><button type="button" data-aller="${a}"><span>${o}</span><b class="${l?"":"vide"}">${l?Ee(l):"\xE0 remplir"}</b></button></li>`,r=a=>a===!0?"oui":a===!1?"non":"";this.feuille(`<div class="fh"><p>Touche une ligne pour la modifier</p><button type="button" class="x" data-a="fermer-recap" aria-label="Fermer">\xD7</button></div><h2>Ma page <em>du jour</em></h2><h3>Ouverture</h3><ul class="fl">${n("etat","Mon \xE9tat",t.emotion.mot&&t.emotion.mot+(t.emotion.n!==""?`, ${t.emotion.n} sur 5`:""))}${n("fenetre","Ma fen\xEAtre",t.fenetreDe&&`${Qt(t.fenetreDe)} \xE0 ${Qt(t.fenetreA)}`)}${n("fenetre","Annonces",t.annonces)}${t.watchlist.map((a,o)=>n("w"+o+"a","Actif "+(o+1),a.actif)+n("w"+o+"b","Sc\xE9narios",a.siA)).join("")}${n("focus","Focus",t.focus)}</ul><h3>S\xE9ance</h3><ul class="fl">${e.trades.length?e.trades.map((a,o)=>n("t"+o+"a","Trade "+(o+1),(a.actif||"sans actif")+(a.nonPris?", refus\xE9":ft(a.resultat)!=null?", "+ei(ft(a.resultat))+" R":""))).join(""):n("choix","Trades",this.choix==="rien"?"aucun, j\u2019ai observ\xE9":"")}</ul><h3>Cl\xF4ture</h3><ul class="fl">${n("observe","Observ\xE9",e.bilan.observe)}${n("bien","Bien fait, \xE0 corriger",e.bilan.bienFait)}${n("lecon","Ma le\xE7on",e.bilan.lecon)}${n("discipline","Sceaux",[r(i.preparation),r(i.conforme),r(i.debrief)].filter(Boolean).join(", "))}${n("note","Ma note",i.note!==""?i.note+" sur 5":"")}</ul><div class="ff"><button type="button" class="or" data-aller="sceau">Aller au scellage</button></div>`)}set(e,t){let i=e.split("."),n=this.D;for(let r=0;r<i.length-1;r++)n=n[i[r]];n[i[i.length-1]]=t,this.garder()}_brancher(){let e=this.el,t=this.M;addEventListener("resize",()=>{let o=t.dispo;t.taille(),this.forme||!["allee","fin","lecture","pause"].includes(this.vue)?this.cadre(this.forme):t.cadrer({...o})}),e.addEventListener("click",o=>{let l=o.target.closest("button");if(!l||!e.contains(l))return;let c=l.dataset,h=c.a;if(h){({quitter:()=>{this.garderTout(),this.boucle=!1,this.son.fermer(),this.o.quitter()},simple:()=>{this.boucle=!1,this.son.fermer(),this.o.simple()},entrer:()=>this.entrer(),film:()=>this.entrer(!0),son:()=>{this.son.ouvrir(),this.son.basculer(),this.maj()},rythme:()=>{this.rapide=!this.rapide,Fi("ji_rythme",this.rapide?"rapide":""),this.maj(),this.dire(this.rapide?"Rythme rapide : sans les pauses ni les entr\xE9es d\u2019acte.":"Rythme immersif : les pauses et la voix reviennent.")},passer:()=>{let g=this.surPasser;this.son.fx("tic"),g&&(this.passer(null),g())},allee:()=>{this.vue!=="seuil"&&this.vue!=="film"&&this.versAllee()},remplir:()=>this.remplir(),"lire-jour":()=>this.lirePage(this.h),fermer:()=>this.versAllee(),recap:()=>this.recap(),"fermer-recap":()=>this.feuille(null),prec:()=>this._voisin(-1),suiv:()=>this._voisin(1),bilan:()=>this.bilan(),"b-suite":()=>this.bilanSuite(),"b-retour":()=>{this.bi>0?(this.bi--,this.ecranBilan()):this.versAllee()},suite:()=>this._suite(),retour:()=>this.avancer(-1),poser:()=>this.poser(),enreg:async()=>{l.disabled=!0,await this.enregistrer()?(this.dire("Page enregistr\xE9e. Il manque une ligne pour que ton jour compte."),this.versAllee()):l.disabled=!1},reecouter:async()=>{let g=++this.jeton;await this.notion("s"+this.sem,g),this.jeton===g&&(this.vue="page",this.etat(),this.cadre(!0),this.afficher("focus"))},"plus-actif":()=>{this.D.prep.watchlist.push(rr()),this.garder(),this.aller("w"+(this.D.prep.watchlist.length-1)+"a",1)},"oter-actif":()=>{this.D.prep.watchlist.splice(+c.i,1),this.garder(),this.aller("w"+(+c.i-1)+"b",-1)},"oter-trade":()=>{this.D.trades.splice(+c.i,1),this.D.trades.length||(this.choix=""),this.garder(),this.aller(this.D.trades.length?"encore":"choix",-1)},"voir-trades":()=>this.aller("encore",1),"cap-choisir":()=>Ce(".ji-capt input[type=file]",e).click()}[h]||(()=>{}))();return}if(c.sem!=null){this.allerSemaine(+c.sem);return}if(c.essai!=null){this.lirePage(-1,this.J.essais()[+c.essai]);return}if(c.aller){this.feuille(null),this.pauseVue=1,this.aller(c.aller,0);return}if(l.closest("[data-emob]")){c.mot?this.B.emotionHorsPlan=this.B.emotionHorsPlan===c.mot?"":c.mot:this.B.seuil=+c.n,this.son.fx("goutte"),this.ecranBilan();return}if(l.closest("[data-pasb]")){let g=l.parentNode.dataset.pasb;this.B[g]=Math.max(0,(parseInt(this.B[g],10)||0)+ +c.n),Ce("b",l.parentNode).textContent=this.B[g],this.son.fx("tic");return}let d=l.closest("[data-emo]");if(d){this._emo(d,c);return}if(c.fen){let[g,v]=c.fen.split("|");this.D.prep.fenetreDe=g,this.D.prep.fenetreA=v,Ce("#ji-de",e).value=g,Ce("#ji-a",e).value=v,this.son.fx("goutte"),t.goutte(),this.garder(),this.cadran();return}if(c.ann){let g=Ce('[data-f="prep.annonces"]',e),v=g.value.split(`
`).map(b=>b.trim()).filter(Boolean),m=/^Aucune/,p;v.includes(c.ann)?p=v.filter(b=>b!==c.ann):m.test(c.ann)?p=[c.ann]:p=v.filter(b=>!m.test(b)).concat(c.ann),g.value=p.join(`
`),this.set("prep.annonces",g.value),this.grandir(g),this.son.fx("sceau"),this.cadran();return}if(c.val){let g=c.val.indexOf("|"),v=c.val.slice(0,g),m=c.val.slice(g+1),p=Ce(`[data-f="${v}"]`,e);if(p&&(p.value=m),this.set(v,m),Ni("[data-val]",l.parentNode).forEach(b=>b.setAttribute("aria-pressed",String(b===l))),this.son.fx("goutte"),t.goutte(),v.startsWith("prep")){let b=+v.split(".")[2];t.reglerFourche(b+1+m.length,m),this.voies(b),t.fouU.base.uP.value=t.fouU.A.uP.value=t.fouU.B.uP.value=0}return}if(c.choix){if(this.choix=c.choix,c.choix==="rien"){this.D.trades=this.D.trades.filter(m=>m.actif||m.resultat!==""),this.son.fx("oui"),t.goutte(),this.garder(),this.aller("observe",1);return}if(this.D.trades.length>=wa){this.dire("12 lignes maximum par jour.",!0);return}let g=Ea(nr(Math.floor((new Date().getHours()+new Date().getMinutes()/60)*4)/4));g.heure="",g.nonPris=c.choix==="refus";let v=this.D.prep.watchlist.filter(m=>m.actif);v.length===1&&(g.actif=v[0].actif),this.D.trades.push(g),this.mom=0,this.garder(),this.son.fx("impact"),t.secousse(.06),this.aller("t"+(this.D.trades.length-1)+"a",1);return}if(c.sens){let g=+this.id.match(/\d+/)[0];this.D.trades[g].sens=c.sens,Ni("[data-sens]",e).forEach(v=>v.setAttribute("aria-pressed",String(v===l))),this.son.fx(c.sens==="A"?"souffle":"descente"),t.poser({c:[1.35,1.75,0],az:-.24,el:.05,l:7.2,h:5,roll:0},.9,De.dos),t.plan.roll=c.sens==="A"?.06:-.06,this.banc(g),this.garder();return}if(c.mom!=null){this.mom=+c.mom,this.son.fx("tic"),this._momz();return}if(c.r!=null){this._res(+c.r,!0);return}if(c.plan){this.verdict(c.plan==="oui");return}if(c.note!=null){this.noter(+c.note);return}let u=l.closest("[data-on]");if(u){let g=c.v==="1",v=u.dataset.on,m=this.D.discipline[v.split(".")[1]];this.set(v,m===g?null:g),Ni("button",u).forEach(p=>p.setAttribute("aria-pressed",String(p===l&&m!==g))),this.son.fx("sceau"),g&&m!==g?(t.goutte(),t.onde(.35,1.4)):t.secousse(.03);return}let f=l.closest("[data-pas]");if(f){let g=f.dataset.pas,v=this.D.discipline,m=g.split(".")[1],p=Math.max(0,Math.min(30,(ft(v[m])||0)+ +c.n));m==="reglesTenues"&&ft(v.reglesApplicables)!=null&&(p=Math.min(p,ft(v.reglesApplicables))),this.set(g,p),Ce("b",f).textContent=p,this.son.fx("tic"),this.regles()}}),e.addEventListener("input",o=>{let l=o.target,c=l.dataset.f;if(l.id==="ji-cap"){this.cap=l.value,Fi("tfj_capital",l.value),this.J.d&&(this.J.d.capital=l.value),clearTimeout(this.zc),this.zc=setTimeout(()=>this.pont.api("journalCapital",{capital:l.value}),1200),this.banc(+this.id.match(/\d+/)[0]);return}if(l.id==="ji-rr"){this._res(+l.value);return}if(l.dataset.b){this.B[l.dataset.b]=l.value,Fi("ji_bilan_"+this.bs,JSON.stringify(this.B)),l.tagName==="TEXTAREA"&&this.grandir(l);return}if(!c||!this.D)return;let h=Ni("textarea[data-f],input[type=text][data-f]",e).length;this.set(c,l.value),l.tagName==="TEXTAREA"&&this.grandir(l),this.son.fx("touche");let d=performance.now();if(d-(this.ts||0)>70){this.ts=d;let g=t.hero.position;t.jaillir(3,()=>({p:[g.x+(Math.random()-.5)*.1,g.y+t.HV+.5,.05],v:[(Math.random()-.5)*.9,.8+Math.random()*1.2,(Math.random()-.5)*.6],vie:.7+Math.random()*.8,s:.016,g:.2,c:[2,1.1,.4]})),t.ag=Math.min(1,t.ag+.06)}(c.startsWith("prep.fen")||c==="prep.annonces")&&this.cadran();let u=c.match(/^prep\.watchlist\.(\d)\.(\w+)/);u&&(this.voies(+u[1]),u[2]==="actif"&&(clearTimeout(this.zw),this.zw=setTimeout(()=>t.reglerFourche(+u[1]+1+l.value.length,l.value),350)));let f=c.match(/^trades\.(\d+)\.(\w+)/);if(f)if(f[2]==="resultat"){let g=ft(l.value),v=Ce("#ji-r",e);v.textContent=g==null?"\u2014":ei(g)+" R",v.className="ji-grand "+(g>0?"pos":g<0?"neg":""),clearTimeout(this.zr),g!=null&&(this.zr=setTimeout(()=>t.tirer(g),500))}else this.banc(+f[1])}),e.addEventListener("change",o=>{let l=o.target;if(l.type==="file"&&l.closest(".ji-capt")){let c=l.files&&l.files[0];l.value="",this._capture(c)}l.dataset.f&&l.value.trim&&l.value.trim()&&this.D&&this.vue==="page"&&(this.son.fx("goutte"),t.goutte())}),e.addEventListener("paste",o=>{if(!(o.target.closest&&o.target.closest(".ji-capt"))||!o.clipboardData)return;let c=[...o.clipboardData.files||[]].find(h=>/^image\//.test(h.type));c&&(o.preventDefault(),this._capture(c))}),e.addEventListener("dragover",o=>{o.target.closest&&o.target.closest(".ji-capt")&&o.preventDefault()}),e.addEventListener("drop",o=>{o.target.closest&&o.target.closest(".ji-capt")&&(o.preventDefault(),this._capture([...o.dataTransfer.files].find(l=>/^image\//.test(l.type))))}),addEventListener("keydown",o=>{let l=o.target.tagName;if(o.key==="Enter"&&!o.isComposing){if(l==="BUTTON"||l==="A"||l==="TEXTAREA"&&!(o.ctrlKey||o.metaKey)&&!o.target.closest(".lecon"))return;if(o.preventDefault(),this.surPasser)Ce(".ji-passer",e).click();else if(this.vue==="page"){let c=Ce(".ji-etape .or",e);c&&c.click()}else this.vue==="bilan"?this.bilanSuite():this.vue==="seuil"&&this.entrer()}else o.key==="Escape"?!Ce(".ji-feuille",e).hidden&&this.vue==="page"?this.feuille(null):this.surPasser?Ce(".ji-passer",e).click():this.vue!=="seuil"&&this.versAllee():this.vue==="page"&&this.id==="note"&&/^[0-5]$/.test(o.key)&&l!=="INPUT"&&this.noter(+o.key)});let i=o=>{let l=o.target.closest&&o.target.closest("#ji-sceller");l&&(o.preventDefault(),this.presser(l))},n=()=>this.relacher();e.addEventListener("pointerdown",i),["pointerup","pointercancel","blur"].forEach(o=>addEventListener(o,n)),e.addEventListener("contextmenu",o=>{o.target.closest("#ji-sceller")&&o.preventDefault()}),e.addEventListener("keydown",o=>{o.target.id==="ji-sceller"&&(o.key===" "||o.key==="Enter")&&!o.repeat&&(o.preventDefault(),o.stopPropagation(),this.presser(o.target))}),e.addEventListener("keyup",o=>{o.target.id==="ji-sceller"&&n()});let r=null;this.cv.addEventListener("pointerdown",o=>{let l=o.clientX,c=o.clientY;if(this.vue==="page"&&this.id==="fenetre"){let h=t.heureSous(l,c);if(h&&h.d<1.3){let d=Un(this.D.prep.fenetreDe),u=Un(this.D.prep.fenetreA),f=v=>v==null?99:Math.min(Math.abs(v-h.h),24-Math.abs(v-h.h));r={t:"c",k:d==null?"fenetreDe":u==null?"fenetreA":f(d)<=f(u)?"fenetreDe":"fenetreA"}}}else this.vue==="page"&&this.id==="note"?r={t:"n",y:c,n:this.D.discipline.note===""?2.5:this.D.discipline.note}:this.vue==="allee"&&(r={t:"a",x:l,x0:l,y0:c,c:this.xv,m:0});r&&(this.cv.setPointerCapture(o.pointerId),this._geste(r,l,c))}),this.cv.addEventListener("pointermove",o=>{if(t.souris.x=o.clientX/t.lw*2-1,t.souris.y=o.clientY/t.lh*2-1,r)this._geste(r,o.clientX,o.clientY);else if(this.vue==="allee"&&o.pointerType==="mouse"){let l=t.bougieSous(o.clientX,o.clientY);t.sel=l,this.cv.style.cursor=l>=0?"pointer":"grab"}});let a=()=>{if(r&&r.t==="a"&&r.m<8){let o=t.bougieSous(r.x,r.y0);o>=0&&this.lirePage(o)}r=null};this.cv.addEventListener("pointerup",a),this.cv.addEventListener("pointercancel",()=>{r=null}),this.cv.addEventListener("wheel",o=>{this.vue==="allee"&&(o.preventDefault(),this._glisser((Math.abs(o.deltaX)>Math.abs(o.deltaY)?o.deltaX:o.deltaY)*.008))},{passive:!1})}_geste(e,t,i){let n=this.M;if(e.t==="c"){let r=n.heureSous(t,i);if(!r)return;let a=nr(r.h);if(this.D.prep[e.k]!==a){this.D.prep[e.k]=a;let o=Ce(e.k==="fenetreDe"?"#ji-de":"#ji-a",this.el);o&&(o.value=a),this.son.fx("tic"),this.garder(),this.cadran()}}else if(e.t==="n"){let r=Math.max(0,Math.min(5,Math.round(e.n+(e.y-i)/(n.lh*.075))));Math.abs(e.y-i)>6&&this.noter(r)}else{e.m=Math.max(e.m,Math.abs(t-e.x0));let r=(e.x-t)*(this.M.plan.dist||10)*.00115;e.x=t,this._glisser(r)}}_glisser(e){let t=this.M;t.couper("cam"),this.xv=Math.max(-2,Math.min(Ye(59)+2,t.plan.c.x+e)),t.plan.c.x=this.xv}_voisin(e){let t=this.lu+e;for(;t>=0&&t<60&&!this.allee[t].j;)t+=e;t>=0&&t<60?this.lirePage(t):this.dire("Pas d\u2019autre page dans ce sens.")}_suite(){let e=this.id,t=this.M;if(e==="lecon"){let i=Ce('[data-f="bilan.lecon"]',this.el),n=this.D.bilan.lecon.trim();if(n&&this.grav!==n){this.grav=n;let r=i.getBoundingClientRect();this.son.fx("grave"),i.classList.add("part");let a=++this.jeton;t.poser({c:[0,1.46,0],az:.03,el:0,l:1.05,h:1.75,derive:.5},2.6),t.graver(n,{x:r.left,y:r.top,w:r.width,h:r.height}).then(()=>Tt(this.rapide?300:1300)).then(()=>{this.jeton===a&&this.avancer(1)});return}}if(/^t\d+a$/.test(e)){let i=this.D.trades[+e.match(/\d+/)[0]];i.nonPris&&!i.vuRef&&(i.vuRef=1,delete i.vuRef)}if(/^t\d+g$/.test(e)&&this.D.trades[+e.match(/\d+/)[0]].nonPris&&!this.rapide){this._refus();return}if(/^t\d+e$/.test(e)){let i=this.D.trades[+e.match(/\d+/)[0]].resultat;if(i!==""&&ft(i)==null){this.dire("Le r\xE9sultat doit \xEAtre un nombre en R, par exemple 2 ou \u22121.",!0);return}}this.avancer(1)}async _refus(){let e=this.M,t=++this.jeton;this.etape(""),this.cadre(!1),this.vue="verdict",this.etat(),this.son.fx("oui"),e.onde(1,2.2),e.emotion("serein",4),e.poser({c:[0,1.7,0],az:.1,el:.02,l:3.6,h:4.6},1.2),this.plein("<h1>Refus\xE9</h1><p>Ne rien faire quand rien ne correspond, c\u2019est aussi trader.</p>","verdict");let i,n=new Promise(a=>{i=a});this.passer(()=>{this.son.taire(),i()});let r=await this.son.dire("v_ref");await Promise.race([r?r.fini.then(()=>Tt(500)):Tt(2400),n]),this.jeton===t&&(this.passer(null),this.plein(""),this.vue="page",this.etat(),this.aller("encore",1))}_emo(e,t){let i=e.dataset.emo,n=i.split("."),r=this.D;if(n.forEach(c=>{r=r[c]}),t.mot)r.mot===t.mot?(r.mot="",r.n=""):r.mot=t.mot,this.son.fx("allume");else if(t.n!=null){if(!r.mot){this.dire("Choisis d\u2019abord une \xE9motion.");return}r.n=+t.n,this.son.fx("meche",+t.n*2)}this.garder(),Ni("[data-mot]",e).forEach(c=>c.setAttribute("aria-pressed",String(c.dataset.mot===r.mot))),Ni(".ji-int [data-n]",e).forEach(c=>c.setAttribute("aria-pressed",String(+c.dataset.n===r.n&&r.n!==""))),Ce(".ji-int",e).toggleAttribute("data-att",!r.mot),Ce(".ji-mot",e).textContent=r.mot?Au[r.mot]:cn;let a=i.match(/^trades\.(\d+)/);if(!a){this.M.emotion(r.mot||"repos",r.n),this.M.secousse(r.n>3?.05:.02),this.M.goutte();return}let o=this.D.trades[+a[1]];o.nonPris&&this.M.emotion(r.mot||"repos",r.n),this.trois(+a[1]);let l=Ce(`[data-mom="${this.mom}"] i`,this.el);l&&(l.textContent=this.motMom(o,this.mom)),t.n!=null&&!o.nonPris&&this.mom<2&&setTimeout(()=>{/d$/.test(this.id)&&(this.mom++,this._momz())},420)}_momz(){let e=+this.id.match(/\d+/)[0],t=this.D.trades[e],i=["emoAvant","emoPendant","emoApres"][this.mom];Ce("#ji-emoz",this.el).innerHTML=this.emoUI("trades."+e+"."+i,t[i]),Ni("[data-mom]",this.el).forEach(n=>n.setAttribute("aria-pressed",String(+n.dataset.mom===this.mom))),this.M.poser({abs:1,c:[Ye(this.M.h)+(this.mom-1)*.45,1.95,2.6],az:(this.mom-1)*.12,el:.02,l:4.8,h:3.3},.9)}_res(e,t){let i=+this.id.match(/\d+/)[0];this.set("trades."+i+".resultat",String(e).replace(".",",").replace("-","\u2212"));let n=Ce("#ji-r",this.el);n.textContent=ei(e)+" R",n.className="ji-grand "+(e>0?"pos":e<0?"neg":""),Ce(`[data-f="trades.${i}.resultat"]`,this.el).value=this.D.trades[i].resultat;let r=Ce("#ji-rr",this.el);+r.value!==e&&(r.value=e),this.son.fx("tic"),clearTimeout(this.zr),this.zr=setTimeout(()=>{this.son.fx(e>=0?"souffle":"descente"),this.M.tirer(e)},t?0:380)}async _capture(e){let t=Ce(".ji-capt",this.el),i=t&&t.dataset.k,n=t&&Ce(".ji-note",t);if(!(!t||!e)){n.className="ji-note",n.textContent="Envoi de ton image\u2026";try{let r=await this.pont.capture(e),a=await this.pont.api("defiCapture",{image:r.data});if(!a||!a.ok||!a.lien)throw new Error(a&&a.erreur||"L\u2019image n\u2019a pas pu \xEAtre envoy\xE9e. R\xE9essaie.");this.set(i,a.lien),Ce("input[type=text]",t).value=a.lien;let o=Ce("img",t);o.src=r.apercu,o.hidden=!1,n.textContent="Image import\xE9e.",this.son.fx("goutte")}catch(r){n.className="ji-note al",n.textContent=typeof r=="string"?r:r&&r.message||"L\u2019image n\u2019a pas pu \xEAtre envoy\xE9e."}}}grandir(e){e.style.height="auto",e.style.height=Math.min(e.scrollHeight,this.M.lh*.4)+"px"}},Cu={serein:"#e8b765",ennui:"#8b8378",peur:"#6f9dff",FOMO:"#ff5c96",avidit\u00E9:"#f2b21c",euphorie:"#ffe2a6",espoir:"#7fd481",regret:"#a37be0",col\u00E8re:"#ff4a2e",soulagement:"#5fd3c2"},$0=s=>{let e=tr[Dn(s)],t=new Date(s+"T12:00:00Z");return e[0].toUpperCase()+e.slice(1)+" "+t.toLocaleDateString("fr-FR",{day:"numeric",month:"long",timeZone:"UTC"})};var Ru={intro:{d:20.68,m:[["Bienvenue",0],["dans",.52],["ton",.72],["journal.",.82],["Ici,",1.74],["chaque",2.8],["jour",3.1],["devient",3.42],["une",3.72],["bougie.",3.92],["Elle",5.04],["ne",5.14],["mesure",5.28],["pas",5.52],["ton",5.68],["argent\xA0:",5.78],["elle",6.62],["mesure",6.88],["ta",7.22],["discipline.",7.42],["Tu",9.1],["l'ouvres",9.26],["le",9.52],["matin,",9.64],["avant",10.18],["la",10.44],["s\xE9ance.",10.6],["Tu",11.82],["la",11.92],["cl\xF4tures",12.04],["le",12.4],["soir,",12.52],["\xE0",13.12],["froid.",13.24],["Soixante",14.48],["jours,",14.94],["soixante",15.74],["bougies.",16.02],["Et",17],["au",17.32],["bout,",17.46],["un",18.12],["graphique",18.24],["que",18.66],["personne",18.84],["d'autre",19.18],["ne",19.48],["peut",19.64],["tracer",19.76],["\xE0",20.06],["ta",20.2],["place.",20.26]]},a1:{d:3.2,m:[["L'ouverture.",0],["Avant",1.43],["le",1.67],["march\xE9,",1.81],["il",2.57],["y",2.63],["a",2.75],["toi.",2.81]]},a2:{d:3.69,m:[["La",0],["s\xE9ance.",.17],["Note",1.17],["ce",1.43],["qui",1.55],["s'est",1.67],["pass\xE9,",1.81],["pas",2.09],["ce",2.49],["que",2.89],["tu",3.03],["aurais",3.13],["voulu.",3.35]]},a3:{d:4.15,m:[["La",.07],["cl\xF4ture.",.19],["La",1.27],["s\xE9ance",1.37],["est",1.65],["finie.",1.77],["Maintenant,",2.65],["on",3.29],["regarde",3.41],["\xE0",3.67],["froid.",3.81]]},prep:{d:2.83,m:[["Ta",0],["pr\xE9paration",.09],["est",.67],["pos\xE9e.",.79],["Reviens",1.69],["apr\xE8s",2.01],["ta",2.17],["s\xE9ance.",2.33]]},scelle:{d:3.01,m:[["Ta",0],["bougie",.12],["est",.46],["allum\xE9e.",.56],["Un",1.42],["jour",1.66],["de",1.84],["plus",1.96],["sur",2.18],["ton",2.38],["graphique.",2.5]]},v_gp:{d:3.82,m:[["Gagn\xE9,",0],["et",.7],["dans",.9],["le",1.16],["plan.",1.32],["Retiens",2.12],["surtout",2.56],["comment",2.82],["tu",3.14],["l'as",3.36],["pris.",3.5]]},v_pp:{d:3.09,m:[["Perdu,",.06],["mais",.4],["ex\xE9cut\xE9.",.82],["C'est",2.24],["un",2.32],["bon",2.46],["trade.",2.6]]},v_gh:{d:3.41,m:[["Gagn\xE9,",.17],["mais",.69],["hors",1.01],["plan.",1.62],["M\xE9fie-toi",2.23],["de",2.83],["celui-l\xE0.",2.91]]},v_ph:{d:3.35,m:[["Perdu,",.01],["et",.39],["hors",.67],["plan.",.96],["Tu",1.95],["viens",2.09],["d'\xE9crire",2.23],["ta",2.49],["prochaine",2.65],["r\xE8gle.",2.89]]},v_ref:{d:3.93,m:[["Refus\xE9.",.08],["Ne",1.16],["rien",1.2],["faire",1.5],["quand",1.78],["rien",2],["ne",2.24],["correspond,",2.34],["c'est",3.08],["aussi",3.2],["trader.",3.54]]},s0:{d:17.77,m:[["Une",0],["seconde.",.12],["Cette",1.16],["page",1.38],["ne",1.74],["compte",2.04],["pas.",2.34],["Profites-en",3.16],["pour",3.82],["te",3.96],["tromper",4.08],["et",4.46],["recommencer.",4.76],["Un",6.42],["bon",7.02],["journal",7.16],["ne",7.4],["se",7.72],["juge",7.88],["pas",8.06],["\xE0",8.28],["la",8.44],["beaut\xE9",8.54],["des",8.82],["phrases.",8.94],["Il",9.84],["se",10.04],["juge",10.26],["\xE0",10.56],["une",10.72],["seule",11.04],["question\xA0:",11.22],["dans",12.56],["un",12.7],["mois,",12.94],["en",13.8],["relisant",13.86],["cette",14.34],["page,",14.52],["est-ce",15.64],["que",15.86],["tu",15.96],["comprendras",16.04],["pourquoi",16.56],["tu",16.86],["as",17.26],["agi\xA0?",17.38]]},s1:{d:24.16,m:[["Une",.02],["seconde.",.14],["Une",1.26],["tendance",1.38],["avance",1.92],["par",2.34],["vagues\xA0:",2.56],["elle",3.66],["pousse,",3.78],["elle",4.74],["respire,",4.82],["elle",5.86],["repousse.",5.94],["Et",6.46],["le",7.24],["m\xEAme",7.64],["signal",7.78],["n'a",8.14],["pas",8.62],["la",8.78],["m\xEAme",8.88],["valeur",9.04],["selon",9.36],["l'endroit",9.72],["o\xF9",10.28],["il",10.42],["appara\xEEt.",10.52],["Une",12.04],["belle",12.46],["bougie",12.68],["d'achat",13.02],["au",13.38],["milieu",13.56],["d'un",13.72],["range,",13.94],["c'est",14.58],["du",14.94],["bruit.",15.04],["La",16.1],["m\xEAme,",16.38],["sur",16.84],["un",17.16],["creux",17.3],["de",17.56],["tendance",17.64],["haussi\xE8re,",18.02],["c'est",18.78],["une",19.14],["information.",19.28],["Alors",20.8],["avant",21.18],["de",21.52],["noter",21.7],["ce",21.94],["que",22],["tu",22.1],["vois,",22.18],["note",23.08],["o\xF9",23.36],["tu",23.8],["es.",23.98]]},s2:{d:20.42,m:[["Une",0],["seconde.",.12],["Si",.96],["tu",1.32],["perds",1.46],["dix",1.94],["pour",2.07],["cent,",2.21],["il",2.34],["te",2.9],["faut",3.02],["environ",3.18],["onze",3.5],["pour",3.91],["cent",4.31],["pour",4.72],["revenir.",4.94],["Si",5.94],["tu",6.08],["perds",6.18],["la",6.4],["moiti\xE9,",6.4],["il",7.36],["te",7.44],["faut",7.58],["cent",7.78],["pour",8.09],["cent.",8.39],["La",8.7],["pente",9.46],["ne",9.74],["monte",10],["pas",10.18],["comme",10.44],["elle",10.62],["descend.",10.74],["C'est",11.66],["pour",11.82],["\xE7a",11.94],["que",12.04],["le",12.16],["stop",12.28],["se",12.58],["place",13.06],["avant",13.24],["d'entrer,",13.68],["l\xE0",14.5],["o\xF9",14.7],["ton",14.82],["id\xE9e",14.96],["devient",15.18],["fausse.",15.44],["Ensuite",16.46],["seulement,",17.02],["tu",18.02],["calcules",18.14],["ta",18.54],["taille.",18.62],["Jamais",19.42],["l'inverse.",19.88]]},s3:{d:20.98,m:[["Une",0],["seconde.",.15],["Il",1.31],["existe",1.43],["quatre",1.79],["trades,",2.19],["pas",2.79],["deux.",2.95],["Gagnant,",3.79],["dans",4.35],["le",4.91],["plan\xA0:",5.03],["parfait.",5.65],["Perdant,",6.57],["dans",7.07],["le",7.49],["plan\xA0:",7.63],["c'est",8.29],["le",8.39],["co\xFBt",8.47],["normal",8.65],["du",8.89],["m\xE9tier.",9.11],["Perdant,",10.05],["hors",10.45],["plan\xA0:",10.91],["la",11.89],["le\xE7on",11.99],["est",12.25],["claire.",12.41],["Et",13.27],["le",13.41],["dernier,",13.53],["le",14.11],["plus",14.17],["dangereux\xA0:",14.31],["gagnant,",15.03],["hors",15.57],["plan.",16.05],["Celui-l\xE0",16.93],["te",17.53],["r\xE9compense",17.89],["pour",18.41],["une",18.57],["mauvaise",18.69],["habitude.",18.97],["C'est",19.71],["lui",20.01],["qu'il",20.15],["faut",20.33],["\xE9crire",20.45],["en",20.63],["gros.",20.83]]},s4:{d:21.96,m:[["Une",0],["seconde.",.14],["Pendant",1.2],["une",1.68],["grosse",1.8],["annonce,",2.04],["des",2.88],["ordres",3.04],["se",3.3],["retirent",3.48],["du",3.94],["carnet.",4.02],["L'\xE9cart",5],["entre",5.44],["l'achat",5.74],["et",6.22],["la",6.36],["vente",6.48],["s'\xE9largit.",6.66],["Ton",7.82],["stop",7.94],["existe",8.2],["toujours,",8.56],["mais",9.52],["il",9.74],["peut",10],["\xEAtre",10.18],["ex\xE9cut\xE9",10.34],["plus",10.94],["loin",11.28],["que",11.52],["pr\xE9vu.",11.64],["Tu",12.74],["pensais",12.86],["perdre",13.14],["un",13.34],["air,",13.62],["tu",14.44],["en",14.44],["perds",14.58],["un",14.74],["et",14.82],["demi.",14.92],["Note",16.04],["l'heure",16.3],["avant",16.64],["la",17],["s\xE9ance.",17.2],["Une",18.34],["annonce",18.44],["connue",18.68],["\xE0",18.96],["l'avance,",19.06],["ce",19.58],["n'est",19.78],["jamais",19.9],["une",20.16],["surprise.",20.4],["C'est",21.28],["un",21.46],["oubli.",21.62]]},s5:{d:21.22,m:[["Une",.04],["seconde.",.18],["Trois",1.3],["arguments",1.56],["qui",1.86],["disent",2.12],["la",2.28],["m\xEAme",2.42],["chose,",2.56],["\xE7a",3.3],["ne",3.5],["fait",3.62],["qu'un",3.72],["seul",3.96],["argument.",4.1],["Deux",5.16],["moyennes",5.5],["mobiles",5.74],["et",6.08],["une",6.14],["tendance,",6.24],["c'est",7.06],["trois",7.32],["fois",7.56],["le",7.76],["m\xEAme",7.88],["constat.",7.98],["Une",9.06],["vraie",9.24],["confluence",9.54],["m\xE9lange",10.12],["des",10.92],["familles",11.06],["diff\xE9rentes\xA0:",11.34],["le",12.48],["contexte,",12.6],["un",13.56],["niveau,",13.68],["un",14.42],["signal,",14.5],["et",14.86],["un",15.6],["risque",15.8],["clair.",16.14],["Compte",17.38],["tes",17.76],["arguments.",17.84],["Puis",18.96],["demande-toi",19.02],["combien",19.58],["sont",20.02],["vraiment",20.36],["ind\xE9pendants.",20.66]]},s6:{d:23.18,m:[["Une",0],["seconde.",.12],["Sous",1.26],["un",1.72],["creux",1.94],["\xE9vident,",2.16],["beaucoup",3.24],["de",3.48],["traders",3.68],["placent",3.88],["leur",4.38],["stop.",4.48],["\xC7a",5.56],["forme",5.8],["une",6],["r\xE9serve",6.16],["d'ordres.",6.52],["Le",7.72],["prix",7.96],["vient",8.14],["parfois",8.38],["la",8.72],["balayer,",9.2],["puis",10.16],["repart",10.32],["dans",10.64],["l'autre",10.8],["sens.",10.92],["Ta",12],["check-list",12.12],["sert",12.48],["\xE0",12.94],["\xE7a\xA0:",13.06],["attendre",13.88],["que",14.24],["la",14.5],["zone",14.6],["soit",14.8],["prise,",15],["que",15.82],["le",15.94],["prix",16.06],["r\xE9agisse,",16.24],["et",16.82],["que",17.36],["la",17.46],["bougie",17.58],["cl\xF4ture.",17.88],["Une",19.12],["case",19.26],["vide,",19.5],["ce",20.26],["n'est",20.44],["pas",20.52],["un",20.62],["d\xE9tail.",20.76],["C'est",21.76],["une",22],["raison",22.2],["d'attendre.",22.56]]},s7:{d:18.22,m:[["Une",.02],["seconde.",.16],["Bien",1.2],["souvent,",1.38],["ton",1.68],["cerveau",2],["d\xE9cide",2.4],["d'abord,",2.84],["et",3.2],["cherche",3.68],["des",3.92],["raisons",4.1],["ensuite.",4.36],["Tu",5.1],["veux",5.42],["acheter\xA0?",5.56],["Tu",6.26],["vas",6.34],["trouver",6.44],["dix",6.7],["arguments",7.18],["pour",7.48],["acheter.",7.68],["C'est",8.36],["le",8.6],["biais",8.7],["de",8.9],["confirmation.",9],["L'antidote",10.32],["tient",10.96],["en",11.28],["une",11.42],["phrase\xA0:",11.56],["qu'est-ce",12.52],["qui",12.78],["me",12.86],["prouverait",12.98],["que",13.44],["j'ai",13.64],["tort\xA0?",13.82],["Si",14.6],["tu",14.78],["n'as",14.88],["pas",15],["la",15.1],["r\xE9ponse",15.2],["avant",15.5],["d'entrer,",15.84],["ce",16.68],["n'est",16.74],["pas",16.82],["un",16.9],["plan.",17.06],["C'est",17.68],["une",17.82],["envie.",17.96]]},s8:{d:20.75,m:[["Une",0],["seconde.",.14],["Une",.98],["\xE9motion",1.3],["n'est",1.7],["pas",2.18],["une",2.36],["erreur.",2.56],["C'est",3.34],["une",3.5],["information.",3.64],["Le",5.04],["probl\xE8me,",5.16],["ce",5.88],["n'est",6.04],["pas",6.12],["d'avoir",6.2],["peur.",6.42],["C'est",7.2],["d'avoir",7.52],["peur",7.74],["\xE0",8.14],["quatre",8.46],["sur",8.88],["cinq,",9.12],["et",9.54],["de",9.84],["cliquer",9.98],["quand",10.36],["m\xEAme.",10.7],["Note",11.82],["le",12],["mot,",12.2],["puis",12.8],["note",12.96],["l'intensit\xE9.",13.2],["Au",14.78],["fil",14.88],["des",15],["pages,",15.16],["tu",15.78],["verras",15.8],["appara\xEEtre",16.04],["ton",16.4],["seuil\xA0:",16.66],["le",17.74],["chiffre",17.84],["\xE0",18.28],["partir",18.5],["duquel",18.74],["tu",19.14],["ne",19.52],["suis",19.68],["plus",19.9],["ton",20.22],["plan.",20.42]]},s9:{d:20.68,m:[["Une",.01],["seconde.",.13],["La",1.23],["motivation",1.29],["change",1.79],["tous",2.27],["les",2.47],["jours.",2.59],["Une",3.23],["routine,",3.45],["non.",4.21],["Avant,",5.01],["pendant,",5.69],["apr\xE8s\xA0:",6.51],["trois",7.37],["moments,",7.81],["toujours",8.45],["les",8.71],["m\xEAmes,",8.93],["m\xEAme",9.83],["les",10.13],["jours",10.31],["o\xF9",10.51],["tu",10.69],["n'en",10.79],["as",10.91],["pas",11.01],["envie.",11.11],["Surtout",12.01],["ces",12.45],["jours-l\xE0.",12.59],["Ta",13.61],["note",13.83],["de",14.01],["discipline",14.11],["ne",14.53],["r\xE9compense",14.77],["pas",15.19],["un",15.33],["bon",15.45],["r\xE9sultat.",15.57],["Elle",16.47],["r\xE9pond",16.69],["\xE0",16.99],["une",17.17],["seule",17.49],["question\xA0:",17.75],["est-ce",18.91],["que",19.15],["j'ai",19.23],["fait",19.37],["ce",19.65],["que",20.07],["j'avais",20.19],["dit\xA0?",20.41]]},s10:{d:19.71,m:[["Une",0],["seconde.",.1],["Le",1],["tilt",1.48],["n'arrive",1.7],["pas",2],["d'un",2.22],["coup.",2.34],["Il",3.3],["monte,",3.32],["degr\xE9",4.26],["par",4.74],["degr\xE9.",4.94],["Un",6.08],["stop",6.38],["touch\xE9.",6.62],["Puis",7.46],["une",7.82],["entr\xE9e",8],["un",8.3],["peu",8.4],["trop",8.52],["rapide.",8.64],["Puis",9.32],["une",9.64],["taille",9.84],["un",10.08],["peu",10.2],["trop",10.28],["grosse.",10.46],["Le",11.84],["coupe-circuit",12.08],["se",12.5],["r\xE8gle",12.78],["\xE0",12.98],["froid,",13.1],["parce",13.88],["qu'\xE0",14.18],["chaud,",14.36],["tu",14.98],["ne",15.12],["l'\xE9couteras",15.2],["plus.",15.5],["Quand",16.62],["il",16.78],["saute,",16.94],["tu",17.78],["ne",17.84],["n\xE9gocies",18.02],["pas.",18.2],["Tu",19.1],["fermes.",19.24]]},s11:{d:21.71,m:[["Une",0],["seconde.",.12],["Trente",1.58],["euros",1.92],["de",2.12],["gain,",2.24],["est-ce",3.06],["que",3.24],["c'est",3.3],["bien\xA0?",3.38],["Impossible",4.3],["\xE0",4.7],["dire.",4.98],["Si",5.8],["tu",5.98],["en",6.08],["risquais",6.18],["dix,",6.58],["c'est",7.24],["trois",7.54],["airs.",7.82],["Si",8.94],["tu",9.04],["en",9.12],["risquais",9.26],["soixante,",9.58],["c'est",10.64],["un",10.92],["demi-air.",11.06],["Le",12.28],["air",12.72],["efface",12.92],["la",13.34],["taille",13.5],["du",13.72],["compte,",13.82],["et",14.1],["laisse",14.66],["la",14.9],["qualit\xE9",15.06],["du",15.4],["trade.",15.58],["Et",16.56],["il",16.72],["rend",16.82],["visible",17],["ton",17.36],["drawdown\xA0:",17.62],["la",18.78],["distance",18.98],["entre",19.28],["ton",19.62],["plus",19.86],["haut,",20.14],["et",20.32],["l\xE0",20.9],["o\xF9",21.06],["tu",21.14],["es",21.26],["aujourd'hui.",21.36]]},s12:{d:20.66,m:[["Une",0],["seconde.",.14],["Regarde",1.26],["derri\xE8re",1.64],["toi.",1.82],["Toutes",2.7],["ces",2.94],["pages,",3.06],["c'est",3.78],["toi",4.02],["qui",4.24],["les",4.66],["as",4.82],["\xE9crites.",4.96],["Le",6.1],["march\xE9",6.32],["va",6.66],["continuer,",6.88],["et",7.24],["bient\xF4t,",8.06],["c'est",8.52],["toi",9.08],["qui",9.3],["te",9.62],["reliras.",9.76],["Alors",10.92],["choisis\xA0:",11.12],["trois",11.54],["colonnes",12.08],["que",12.88],["tu",13],["gardes",13.1],["pour",13.38],["toujours.",13.5],["Pas",14.6],["dix.",14.82],["Trois.",15.72],["Un",16.88],["journal",17],["court",17.24],["que",17.6],["tu",17.84],["tiens",17.94],["vaut",18.42],["mieux",18.76],["qu'un",18.98],["journal",19.2],["parfait",19.4],["que",19.86],["tu",20.08],["abandonnes.",20.2]]}};var Pu=`.ji{--or:#d9ad5f;--or2:#f0d59a;--iv:#f6eedd;--tx:#d9d0be;--mu:#b3a994;--fil:rgba(217,173,95,.32);--noir:#070504;--pos:#8fdcc9;--neg:#ff9a90;
  --fd:"Bodoni Moda",Didot,"Bodoni 72",Georgia,serif;--fb:"Archivo",system-ui,-apple-system,"Segoe UI",sans-serif;
  position:fixed;inset:0;overflow:hidden;background:#030201;color:var(--tx);font:400 16px/1.5 var(--fb);-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none;color-scheme:dark;}
/* les d\xE9li\xE9s restent lisibles : un 4 ne doit jamais ressembler \xE0 un 1 */
.ji,.ji *{font-variation-settings:"opsz" 12!important}
.ji *,.ji *::before,.ji *::after{box-sizing:border-box;min-width:0}
.ji canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:0}
.ji[data-vue=allee] canvas{cursor:grab}
.ji button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.ji :focus-visible{outline:2px solid var(--or2);outline-offset:4px;border-radius:6px}
.ji h1,.ji h2,.ji h3,.ji p,.ji dl,.ji dd,.ji ul,.ji blockquote{margin:0;padding:0;list-style:none}
.ji em{font-style:italic;color:var(--or2)}
.ji small{font-size:.5em;color:var(--mu);font-family:var(--fb);letter-spacing:0}
.ji .pos{color:var(--pos)}.ji .neg{color:var(--neg)}
.ji [hidden]{display:none!important}

/* boutons */
.ji .or{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 28px;border-radius:99px;background:linear-gradient(180deg,#f2d9a2,#cf9d49);color:#1a1206;font-weight:650;box-shadow:inset 0 0 0 1px rgba(255,244,214,.5),0 14px 44px -14px rgba(235,180,90,.75);transition:transform .25s,box-shadow .3s,filter .3s;text-align:center;line-height:1.2}
.ji .or:hover{transform:translateY(-2px);box-shadow:inset 0 0 0 1px rgba(255,244,214,.7),0 20px 54px -14px rgba(245,195,110,.95)}
.ji .or:active{transform:scale(.97)}.ji .or:disabled{filter:grayscale(.6) brightness(.7);cursor:progress}
.ji .fil{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 24px;border-radius:99px;box-shadow:inset 0 0 0 1px var(--fil);background:rgba(7,5,4,.45);color:var(--iv);font-weight:550;transition:background .25s,box-shadow .25s;text-align:center;line-height:1.2}
.ji .fil:hover{background:rgba(217,173,95,.14);box-shadow:inset 0 0 0 1px var(--or)}.ji .fil.pt{min-height:44px;padding:0 16px;margin:0 6px 6px 0}
.ji .lien{min-height:44px;padding:0 4px;color:var(--mu);text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(179,169,148,.4)}.ji .lien:hover{color:var(--iv)}

/* en-t\xEAte */
.ji-haut{position:absolute;z-index:6;inset:0 0 auto;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:16px;padding:16px 24px;transition:opacity .5s}
.ji-marque{justify-self:start;display:flex!important;align-items:center;gap:12px;min-height:44px}.ji-marque img{width:38px;height:38px;filter:drop-shadow(0 0 14px rgba(217,173,95,.35))}.ji-marque span{font:600 17px/1 var(--fd);color:var(--iv);white-space:nowrap}
.ji-outils{justify-self:end;display:flex;gap:6px}
.ji-o{display:inline-flex!important;align-items:center;gap:8px;min-height:44px;padding:0 12px!important;border-radius:99px;color:var(--mu)!important;font-size:14px!important;transition:background .2s,color .2s}.ji-o:hover{background:rgba(217,173,95,.12)!important;color:var(--iv)!important}
.ji-o svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.ji-o[data-a=rythme][aria-pressed=true]{color:var(--or2)!important;box-shadow:inset 0 0 0 1px var(--fil)}
.ji-o[data-a=son] .off,.ji-o[data-a=son][aria-pressed=false] .on{display:none}.ji-o[data-a=son][aria-pressed=false] .off{display:inline}
.ji-si-page{display:none!important}.ji[data-vue=page] .ji-si-page{display:inline-flex!important}
.ji[data-vue=film] .ji-haut,.ji[data-vue=pause] .ji-haut,.ji[data-vue=seuil] .ji-marque{opacity:0;pointer-events:none}
.ji-fil{display:flex;gap:10px}
.ji-fil button{display:grid;gap:8px;width:clamp(76px,10vw,148px);min-height:44px;align-content:center;text-align:left;color:var(--mu);font-size:14px;transition:color .3s}
.ji-fil button::after{content:"";height:2px;border-radius:2px;background:linear-gradient(90deg,var(--or2) calc(var(--k)*100%),rgba(217,173,95,.2) 0);transition:background .4s}
.ji-fil button[aria-current=true]{color:var(--iv)}

/* l'\xE9cran de saisie */
.ji-ombre{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .8s;background:linear-gradient(90deg,rgba(4,3,2,.90) 0,rgba(4,3,2,.70) 34%,rgba(4,3,2,0) 62%)}
.ji.forme .ji-ombre{opacity:1}
.ji-etape{position:absolute;z-index:4;left:clamp(24px,6vw,104px);top:76px;bottom:16px;width:min(500px,43vw);display:flex;flex-direction:column;gap:20px;overflow-y:auto;overscroll-behavior:contain;padding:12px 10px 24px 4px;scrollbar-width:none;opacity:0}
.ji-etape::before,.ji-etape::after{content:"";margin:auto}.ji-etape::-webkit-scrollbar{display:none}
.ji-etape:empty{pointer-events:none}.ji-etape.vu{opacity:1}
.ji-etape>*{opacity:0;transform:translateY(22px);filter:blur(6px);transition:opacity .6s,transform .8s cubic-bezier(.16,1,.3,1),filter .6s}
.ji-etape.vu>*{opacity:1;transform:none;filter:none}
.ji-etape.vu>*:nth-child(2){transition-delay:.08s}.ji-etape.vu>*:nth-child(3){transition-delay:.15s}.ji-etape.vu>*:nth-child(4){transition-delay:.22s}.ji-etape.vu>*:nth-child(5){transition-delay:.28s}.ji-etape.vu>*:nth-child(n+6){transition-delay:.34s}
.ji h2{font:500 clamp(34px,3.7vw,54px)/1.04 var(--fd);letter-spacing:-.012em;color:var(--iv);text-wrap:balance}
.ji-k{color:var(--or)}.ji-s{color:var(--tx);max-width:44ch}
.ji-note{font-size:14.5px;color:var(--mu);min-height:1.4em}.ji-note.al{color:var(--neg)}
.ji-c{display:grid;gap:4px}.ji-c>span{font-size:14.5px;color:var(--mu)}
.ji input[type=text],.ji input[type=time],.ji textarea{width:100%;min-height:48px;padding:8px 0 10px;border:0;border-bottom:1px solid var(--fil);border-radius:0;background:none;color:var(--iv);font:500 19px/1.4 var(--fb);outline:0;resize:none;user-select:text;-webkit-user-select:text;transition:border-color .3s,box-shadow .3s,color .3s}
.ji input::placeholder,.ji textarea::placeholder{color:rgba(179,169,148,.42)}
.ji input:focus,.ji textarea:focus{border-color:var(--or2);box-shadow:0 14px 26px -22px rgba(245,195,110,.95)}
.ji-c.gros input,.ji-c.gros textarea{font:500 clamp(23px,2.1vw,29px)/1.3 var(--fd)}
.ji-c.lecon textarea{font:italic 500 clamp(27px,2.6vw,37px)/1.22 var(--fd);color:var(--or2)}.ji-c.lecon textarea.part{color:transparent!important;border-color:transparent}
.ji-c.court{max-width:180px}.ji-duo{display:grid;grid-template-columns:1fr 1fr;gap:20px}.ji-trio{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.ji-puces{display:flex;flex-wrap:wrap;gap:8px}
.ji-puces button,.ji-int button,.ji-notes button,.ji-on button{min-height:44px;padding:0 16px;border-radius:99px;box-shadow:inset 0 0 0 1px rgba(217,173,95,.24);background:rgba(7,5,4,.5);color:var(--tx);font-size:15px;transition:background .25s,color .25s,box-shadow .25s,transform .2s}
.ji-puces button:hover{box-shadow:inset 0 0 0 1px var(--or);color:var(--iv)}.ji-puces button:active{transform:scale(.95)}
.ji [aria-pressed=true]:is(.ji-puces button,.ji-int button,.ji-notes button,.ji-on button){background:linear-gradient(180deg,#f2d9a2,#cf9d49);color:#1a1206;box-shadow:0 8px 28px -10px rgba(245,195,110,.8);font-weight:600}
.ji-emo .ji-puces button{position:relative;padding-left:32px}.ji-emo .ji-puces button::before{content:"";position:absolute;left:14px;top:50%;width:8px;height:11px;margin-top:-6px;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:var(--c);box-shadow:0 0 12px 1px var(--c)}
.ji-emo .ji-puces [aria-pressed=true]{background:color-mix(in srgb,var(--c) 84%,#fff)!important;box-shadow:0 10px 36px -8px var(--c)!important}
.ji-emo{display:grid;gap:16px}.ji-mot{font:italic 500 19px/1.35 var(--fd);color:var(--or2);min-height:2.7em}
.ji-int{display:flex;align-items:center;gap:6px;transition:opacity .3s;flex-wrap:wrap}.ji-int[data-att]{opacity:.4}.ji-int span{font-size:14.5px;color:var(--mu);margin-right:8px}.ji-int button,.ji-notes button{width:46px;padding:0;font-variant-numeric:tabular-nums}
.ji-nav{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;padding-top:6px}.ji-nav .ret{margin-left:auto}
.ji-voie{display:grid;grid-template-columns:38px 1fr;gap:12px}.ji-voie>b{font:italic 500 40px/1 var(--fd);padding-top:14px}.ji-voie>div{display:grid;gap:8px}.va>b{color:var(--or2)}.vb>b{color:#b9cdf6}.ji-voie .ji-c{grid-template-columns:44px 1fr;align-items:center}.ji-voie .ji-c>span{font:italic 500 17px/1 var(--fd);color:var(--mu)}
.ji-res{display:grid}.ji-res li{border-bottom:1px solid rgba(217,173,95,.16)}.ji-res button{width:100%;min-height:48px;text-align:left;padding:10px 0;color:var(--iv)}.ji-res button span{display:inline-block;width:84px;color:var(--mu);font-size:14.5px}.ji-res b{font-weight:600}
.ji-choix{display:grid;gap:12px}.ji-choix button{display:grid;gap:3px;text-align:left;padding:18px 22px;border-radius:16px;box-shadow:inset 0 0 0 1px rgba(217,173,95,.26);background:linear-gradient(100deg,rgba(217,173,95,.11),rgba(7,5,4,.5) 70%);transition:transform .35s cubic-bezier(.16,1,.3,1),box-shadow .3s}.ji-choix button:hover{transform:translateX(10px);box-shadow:inset 0 0 0 1px var(--or),0 20px 60px -30px rgba(245,195,110,.8)}.ji-choix b{font:500 25px/1.15 var(--fd);color:var(--iv)}.ji-choix span{color:var(--mu);font-size:15px}
.ji-sens{display:grid;grid-template-columns:1fr 1fr;gap:12px}.ji-sens button{min-height:92px;border-radius:16px;font:500 30px/1 var(--fd);box-shadow:inset 0 0 0 1px rgba(217,173,95,.28);background:rgba(7,5,4,.5);transition:.3s}.ji-sens [aria-pressed=true]{color:#1a1206;background:linear-gradient(180deg,#f2d9a2,#cf9d49);box-shadow:0 18px 60px -20px rgba(245,195,110,.9)}.ji-sens [data-sens=V][aria-pressed=true]{background:linear-gradient(180deg,#d6e2ff,#7f9fe0);box-shadow:0 18px 60px -20px rgba(130,165,240,.9)}
.ji-grand{font:500 clamp(48px,5.6vw,78px)/1 var(--fd);color:var(--or2);font-variant-numeric:lining-nums tabular-nums;min-height:1em}.ji-grand small{font-size:.32em}
.ji input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:44px;background:none;cursor:grab}
.ji input[type=range]::-webkit-slider-runnable-track{height:4px;border-radius:4px;background:linear-gradient(90deg,#e2574a 0,#e2574a 27%,#f6eedd 27.3%,#e8b765 28%)}.ji input[type=range]::-moz-range-track{height:4px;border-radius:4px;background:linear-gradient(90deg,#e2574a 27%,#e8b765 28%)}
.ji input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;margin-top:-13px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3d2,#d09d48 70%);box-shadow:0 0 30px rgba(245,195,110,.9)}.ji input[type=range]::-moz-range-thumb{width:30px;height:30px;border:0;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3d2,#d09d48 70%);box-shadow:0 0 30px rgba(245,195,110,.9)}
.ji-ech{display:flex;justify-content:space-between;color:var(--mu);font-size:14px;margin-top:-14px;position:relative}.ji-ech span:nth-child(2){position:absolute;left:27.3%;transform:translateX(-50%)}
.ji-plan{display:grid;grid-template-columns:1fr 1fr;gap:14px}.ji-plan button{min-height:clamp(130px,24vh,210px);border-radius:20px;font:500 clamp(46px,5vw,68px)/1 var(--fd);color:var(--iv);transition:.35s cubic-bezier(.16,1,.3,1)}
.ji-plan [data-plan=oui]{background:radial-gradient(circle at 50% 110%,rgba(240,190,95,.55),rgba(217,173,95,.08) 70%);box-shadow:inset 0 0 0 1px rgba(240,213,154,.6)}.ji-plan [data-plan=non]{background:radial-gradient(circle at 50% 110%,rgba(230,60,40,.5),rgba(230,60,40,.06) 70%);box-shadow:inset 0 0 0 1px rgba(255,120,100,.5)}.ji-plan button:hover{transform:translateY(-6px) scale(1.02)}
.ji-mom{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.ji-mom button{display:grid;gap:2px;min-height:62px;align-content:center;border-bottom:2px solid rgba(217,173,95,.2);color:var(--mu);font:500 20px/1.2 var(--fd);transition:.3s}.ji-mom i{font:400 14px/1.2 var(--fb);color:var(--or);min-height:1.2em}.ji-mom [aria-pressed=true]{color:var(--iv);border-color:var(--or2)}
.ji-lig{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:54px;border-bottom:1px solid rgba(217,173,95,.14);color:var(--iv)}
.ji-on{display:flex;gap:6px;flex:none}.ji-on button{min-width:64px}.ji-on [data-v="0"][aria-pressed=true]{background:linear-gradient(180deg,#ffb3a8,#d9543f)!important;box-shadow:0 8px 28px -10px rgba(230,80,60,.8)!important}
.ji-pas{display:flex;align-items:center;gap:4px;flex:none}.ji-pas button{width:44px;height:44px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(217,173,95,.3);font-size:20px;color:var(--or2)}.ji-pas b{width:48px;text-align:center;font:500 26px/1 var(--fd);color:var(--iv);font-variant-numeric:lining-nums}
.ji-notes{display:flex;gap:10px;flex-wrap:wrap}.ji-notes button{width:60px;height:60px;font:500 25px/1 var(--fd);font-variant-numeric:lining-nums}
.ji-coches{display:grid;gap:4px}.ji-coches li{position:relative;padding:9px 0 9px 36px;color:var(--mu)}.ji-coches li button{text-decoration:underline;text-underline-offset:4px;text-align:left}.ji-coches li::before{content:"";position:absolute;left:0;top:10px;width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--fil)}.ji-coches .ok{color:var(--iv)}.ji-coches .ok::before{background:radial-gradient(circle at 40% 30%,#ffe9b8,#cf9d49);box-shadow:0 0 18px rgba(245,195,110,.6)}.ji-coches .ok::after{content:"";position:absolute;left:7px;top:15px;width:9px;height:5px;border:solid #1a1206;border-width:0 0 2px 2px;transform:rotate(-45deg)}
.ji-sceller{--k:0;position:relative;width:min(100%,340px);height:78px;border-radius:99px;overflow:hidden;box-shadow:inset 0 0 0 1px var(--or),0 0 70px -20px rgba(245,195,110,.9);color:var(--iv)!important;font-weight:650!important;font-size:18px!important;touch-action:none!important;transition:transform .3s}.ji-sceller i{position:absolute;inset:0;background:linear-gradient(90deg,#b67a2a,#f6dda6);transform-origin:0 50%;transform:scaleX(var(--k))}.ji-sceller span{position:relative;mix-blend-mode:normal;text-shadow:0 1px 8px rgba(0,0,0,.55)}.ji-sceller.on{transform:scale(1.04)}
.ji-capt img{width:100%;max-height:220px;object-fit:contain;border-radius:12px;background:#000}
.ji blockquote{padding:16px 20px;border-radius:14px;background:rgba(217,173,95,.10)}.ji blockquote p{font:italic 500 19px/1.45 var(--fd);color:var(--iv)}.ji blockquote footer{margin-top:8px;color:var(--or);font-size:14.5px}
.ji-grille{display:grid;grid-template-columns:repeat(4,1fr);gap:16px 14px}.ji-grille dt,.ji-chif dt{font-size:14px;color:var(--mu);line-height:1.25}.ji-grille dd,.ji-chif dd{font:500 29px/1.15 var(--fd);color:var(--iv);font-variant-numeric:lining-nums;white-space:nowrap}.ji-grille dd.pos,.ji-chif dd.pos{color:var(--pos)}.ji-grille dd.neg,.ji-chif dd.neg{color:var(--neg)}
.ji-grille div{display:flex;flex-direction:column;justify-content:space-between;gap:4px}
.ji-duel{display:grid;gap:10px}.ji-duel div{display:grid;grid-template-columns:86px 1fr 96px;gap:12px;align-items:center}.ji-duel b{font:500 21px/1 var(--fd);white-space:nowrap}.ji-duel i{height:12px;border-radius:12px;background:linear-gradient(90deg,var(--or2) calc(var(--v)*100%),rgba(217,173,95,.12) 0)}.ji-duel div+div i{background:linear-gradient(90deg,#e2574a calc(var(--v)*100%),rgba(217,173,95,.12) 0)}.ji-duel span{color:var(--mu);font-size:14.5px}

/* plein \xE9cran */
.ji-plein{position:absolute;z-index:3;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:84px 24px 40px;pointer-events:none}
.ji-plein>*{opacity:0;transform:translateY(26px);filter:blur(10px);transition:opacity 1s,transform 1.3s cubic-bezier(.16,1,.3,1),filter 1s}.ji-plein.vu>*{opacity:1;transform:none;filter:none}.ji-plein.vu>*:nth-child(2){transition-delay:.14s}.ji-plein.vu>*:nth-child(3){transition-delay:.26s}.ji-plein.vu>*:nth-child(n+4){transition-delay:.38s}
.ji-plein button,.ji-plein a{pointer-events:auto}
.ji h1{font:500 clamp(46px,8.4vw,124px)/.98 var(--fd);letter-spacing:-.022em;color:var(--iv);text-wrap:balance;text-shadow:0 6px 60px rgba(0,0,0,.75)}.ji h1.rouge{color:#ffb0a4}
.ji-plein>p{font-size:clamp(18px,1.9vw,24px);color:var(--iv);text-shadow:0 2px 24px #000;max-width:36ch}.ji-bonjour{color:var(--or2)!important;font:italic 500 clamp(21px,2.2vw,28px)/1.2 var(--fd)!important}
.ji-plein>small{font-size:14.5px;color:var(--mu)}
.ji-act{display:flex;flex-wrap:wrap;gap:12px 18px;justify-content:center;padding-top:8px}
.ji-plein.seuil{background:radial-gradient(ellipse at 50% 50%,rgba(4,3,2,.62),rgba(4,3,2,0) 70%)}
.ji-plein.acte{justify-content:flex-end;padding-bottom:17vh}.ji-plein.acte.a2 h1{font-size:clamp(56px,11vw,168px)}.ji-plein.acte.a2>*{transition-duration:.35s;transition-delay:0s!important}
.ji-plein.verdict{justify-content:flex-end;padding-bottom:13vh}.ji-plein.verdict h1{font-size:clamp(40px,6.6vw,96px)}
.ji-plein.fin{justify-content:flex-start;padding-top:11vh;background:linear-gradient(180deg,rgba(4,3,2,.8) 30%,rgba(4,3,2,0) 66%)}.ji-plein.fin h1{font-size:clamp(42px,6vw,88px)}
.ji-5{display:flex;gap:14px}.ji-5 i{width:14px;height:46px;border-radius:4px;box-shadow:inset 0 0 0 1px var(--fil)}.ji-5 .ok{background:linear-gradient(180deg,#ffe9b8,#b67a2a);box-shadow:0 0 30px rgba(245,195,110,.75)}
.ji-chif{display:flex;gap:14px clamp(22px,4vw,56px);flex-wrap:wrap;justify-content:center;text-align:left}.ji-fin .ji-chif dd{font-size:40px}
.ji-plein.allee{background:radial-gradient(ellipse 60% 62% at 0 0,rgba(4,3,2,.86),rgba(4,3,2,0)),linear-gradient(0deg,rgba(4,3,2,.82),rgba(4,3,2,0) 34%);justify-content:space-between;align-items:stretch;padding:92px clamp(20px,4vw,56px) 26px;text-align:left}
.ji-tab{display:grid;gap:10px;justify-items:start;max-width:640px}.ji-date{font:500 clamp(27px,3.2vw,44px)/1.1 var(--fd);color:var(--iv);text-wrap:balance;text-shadow:0 2px 30px #000}.ji-sous{color:var(--tx);text-shadow:0 1px 14px #000}.ji-tab .ji-act{justify-content:flex-start}
.ji-bas{display:grid;gap:16px;justify-items:start}.ji-sems{display:flex;gap:4px;max-width:100%;overflow-x:auto;scrollbar-width:none;pointer-events:auto}.ji-sems::-webkit-scrollbar{display:none}.ji-sems button{flex:none;min-width:48px;min-height:44px;padding:0 12px;border-radius:99px;color:var(--mu);font:500 17px/1 var(--fd);transition:.25s}.ji-sems button:hover{color:var(--iv)}.ji-sems .futur{opacity:.45}.ji-sems [aria-pressed=true]{background:rgba(217,173,95,.17);color:var(--or2);box-shadow:inset 0 0 0 1px var(--or);opacity:1}
.ji-bas .ji-chif{justify-content:flex-start}.ji-aide{font-size:14.5px;color:var(--mu)}

/* voix off */
.ji-voixoff{position:absolute;z-index:5;left:50%;bottom:clamp(76px,11vh,120px);width:min(900px,90vw);transform:translateX(-50%);text-align:center;font:500 clamp(23px,2.7vw,38px)/1.24 var(--fd)!important;color:var(--iv);opacity:0;transition:opacity .4s;pointer-events:none;text-shadow:0 2px 26px #000,0 0 3px rgba(0,0,0,.8);text-wrap:balance}.ji-voixoff.vu{opacity:1}
.ji-voixoff span{opacity:.16;transition:opacity .28s,color .6s;color:var(--or2)}.ji-voixoff .dit{opacity:1;color:var(--iv)}
.ji-passer{position:absolute!important;z-index:7;right:24px;bottom:22px;min-height:44px;padding:0 20px!important;border-radius:99px;color:var(--mu)!important;font-size:15px!important;box-shadow:inset 0 0 0 1px rgba(179,169,148,.28);background:rgba(4,3,2,.5)!important}.ji-passer:hover{color:var(--iv)!important}

/* la page qu'on relit */
.ji-feuille{position:absolute;z-index:8;right:0;top:0;bottom:0;width:min(560px,100vw);overflow-y:auto;overscroll-behavior:contain;padding:26px clamp(20px,3vw,40px) 48px;background:linear-gradient(90deg,rgba(12,9,6,.86),rgba(12,9,6,.97) 26%);transform:translateX(60px);opacity:0;transition:transform .7s cubic-bezier(.16,1,.3,1),opacity .45s;display:grid;gap:16px;align-content:start;user-select:text;-webkit-user-select:text}.ji-feuille.vu{transform:none;opacity:1}
.fh{display:flex;justify-content:space-between;align-items:center;gap:12px;color:var(--or)}.fh .x{width:44px;height:44px;font-size:28px!important;border-radius:50%;box-shadow:inset 0 0 0 1px var(--fil);flex:none}
.ji-feuille h2{font-size:42px}.ji-feuille h3{font:500 23px/1.2 var(--fd);color:var(--or2);padding-top:14px;border-top:1px solid rgba(217,173,95,.18)}
.ji-feuille dl{display:grid;gap:9px}.ji-feuille dl div{display:grid;grid-template-columns:132px 1fr;gap:14px}.ji-feuille dt{color:var(--mu);font-size:14.5px;padding-top:1px}.ji-feuille dd{color:var(--iv);white-space:pre-wrap;overflow-wrap:anywhere}.ji-feuille a{color:var(--or2)}
.fw{display:grid;gap:10px;padding:16px 18px;border-radius:14px;background:rgba(217,173,95,.065)}.fw>b{font:600 20px/1.2 var(--fd);color:var(--iv)}.ft{grid-template-columns:1fr auto}.ft strong{font:500 23px/1.1 var(--fd)}.ft dl{grid-column:1/-1}.flecon{font:italic 500 25px/1.32 var(--fd);color:var(--or2)}.ff{display:flex;flex-wrap:wrap;gap:10px;padding-top:10px}
.fl{display:grid}.fl button{display:grid;grid-template-columns:132px 1fr;gap:14px;width:100%;text-align:left;padding:11px 0;border-bottom:1px solid rgba(217,173,95,.12)}.fl span{color:var(--mu);font-size:14.5px}.fl b{font-weight:500;color:var(--iv);overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.fl .vide{color:var(--neg);font-weight:400}.fl button:hover b{color:var(--or2)}

.ji-dire{position:absolute;z-index:9;left:50%;top:80px;transform:translate(-50%,-16px);max-width:min(560px,90vw);padding:13px 22px!important;border-radius:16px;background:rgba(24,18,11,.96);box-shadow:inset 0 0 0 1px var(--fil),0 20px 60px #000;color:var(--iv);opacity:0;pointer-events:none;transition:.4s;text-align:center}.ji-dire.vu{opacity:1;transform:translate(-50%,0)}.ji-dire.err{color:#ffc2b8;box-shadow:inset 0 0 0 1px rgba(255,120,100,.5)}
.ji-voile{position:absolute;z-index:20;inset:0;background:#030201;display:grid;place-items:center;transition:opacity 1.4s,visibility 1.4s}.ji-voile i{width:10px;height:34px;border-radius:50% 50% 50% 50%/70% 70% 30% 30%;background:linear-gradient(0deg,#b8541a,#ffd27a 55%,#fff6dc);box-shadow:0 0 50px 8px rgba(255,150,50,.5);animation:jiflamme 1.1s ease-in-out infinite alternate}.ji-voile.fini{opacity:0;visibility:hidden}
@keyframes jiflamme{to{transform:scale(1.15,1.3) skewX(4deg)}}

@media(max-width:819px){
  .ji-haut{padding:10px 14px;gap:6px;grid-template-columns:auto 1fr auto;padding-top:max(10px,env(safe-area-inset-top))}.ji-marque span,.ji-o span{display:none}.ji-marque img{width:34px;height:34px}.ji-o{padding:0 10px!important}.ji-outils{gap:0}
  .ji-fil{justify-content:center;gap:7px}.ji-fil button{width:auto;flex:1;max-width:92px;font-size:13px;gap:5px}
  .ji-ombre{background:linear-gradient(0deg,rgba(4,3,2,.97) 0,rgba(4,3,2,.93) 48%,rgba(4,3,2,0) 72%)}
  .ji-etape{left:0;right:0;width:auto;top:auto;bottom:0;max-height:62%;gap:14px;padding:14px 20px max(20px,env(safe-area-inset-bottom));mask-image:linear-gradient(180deg,transparent 0,#000 14px)}.ji-etape::before,.ji-etape::after{display:none}
  .ji h2{font-size:32px}.ji-mot{min-height:0;font-size:17px}.ji-s{font-size:15.5px}
  .ji-nav{position:sticky;bottom:calc(-1*max(20px,env(safe-area-inset-bottom)));margin-bottom:-20px;padding:10px 0 max(20px,env(safe-area-inset-bottom));background:linear-gradient(0deg,#060403 72%,transparent);gap:8px 14px}.ji-nav .or{flex:1 1 auto;min-height:50px;padding:0 20px}.ji-nav .fil{min-height:50px;flex:1 1 auto}
  .ji-puces button{min-height:42px;padding:0 13px;font-size:14.5px}.ji-emo .ji-puces button{padding-left:28px}.ji-emo .ji-puces button::before{left:12px}.ji-int span{width:100%;margin:0}.ji-emo{gap:12px}
  .ji-choix button{padding:14px 18px}.ji-choix b{font-size:22px}.ji-sens button{min-height:70px}.ji-plan button{min-height:112px}.ji-notes{justify-content:space-between;gap:6px}.ji-notes button{width:48px;height:54px}
  .ji-grille{grid-template-columns:repeat(2,1fr);gap:12px}.ji-grille dd{font-size:25px}
  .ji-plein{padding:70px 20px 34px}.ji-plein.acte{padding-bottom:20vh}.ji-plein.verdict{padding-bottom:15vh}.ji-plein.allee{padding:74px 18px max(16px,env(safe-area-inset-bottom))}
  .ji-plein.allee .ji-act{width:100%}.ji-plein.allee .ji-act button{flex:1 1 100%}.ji-tab{width:100%}.ji-bas{gap:12px}.ji-bas .ji-chif{gap:10px;display:grid;grid-template-columns:repeat(4,1fr);width:100%}.ji-bas .ji-chif div{display:flex;flex-direction:column;justify-content:space-between}.ji-bas .ji-chif dd{font-size:24px}.ji-bas .ji-chif dt{font-size:13px}
  .ji-voixoff{bottom:15vh}.ji-passer{right:14px;bottom:max(14px,env(safe-area-inset-bottom))}
  .ji-feuille{background:#0c0906;width:100vw;padding-top:max(18px,env(safe-area-inset-top))}.ji-feuille dl div,.fl button{grid-template-columns:108px 1fr}
}
@media(max-height:640px) and (min-width:820px){.ji h2{font-size:34px}.ji-etape{gap:14px;top:64px}.ji-plan button{min-height:110px}}
@media(prefers-reduced-motion:reduce){.ji *,.ji *::before,.ji *::after{animation:none!important;transition-duration:.01s!important;transition-delay:0s!important}}
`;var Iu="tf_plans_";async function Z0(s){let e=s.pont,t=document.createElement("style");t.textContent=Pu,document.head.appendChild(t),await Promise.race([Promise.all(['500 20px "Bodoni Moda"','600 20px "Bodoni Moda"','italic 500 20px "Bodoni Moda"','italic 600 20px "Bodoni Moda"',"600 20px Archivo","400 20px Archivo"].map(a=>document.fonts.load(a))),new Promise(a=>setTimeout(a,2500))]).catch(()=>{});let i=document.createElement("div");i.className="ji",i.id="ji",i.style.zIndex=9e3,document.body.appendChild(i);let n=document.documentElement.style.overflow;document.documentElement.style.overflow="hidden";let r=(a,o)=>e.api(a,Object.assign({jeton:e.jeton()},o||{})).then(l=>(l&&l.journal&&(l.journal.prenom=(e.eleve&&e.eleve()||{}).prenom||""),l));try{let a=new Ca({racine:i,base:s.base,mots:Ru,pont:{api:r,capture:e.capture},quitter:s.quitter,simple:s.simple,tier:s.tier==null?null:s.tier,stockage:{lire:o=>e.lire(Iu+o),ecrire:(o,l)=>{let c=String(l);c.length<19e3&&e.ecrire(Iu+o,c)}}});return await a.demarrer(),a}catch(a){throw i.remove(),t.remove(),document.documentElement.style.overflow=n,a}}window.TFJ_IMMERSION={ouvrir:Z0};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
