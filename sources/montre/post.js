import * as T from 'three';
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Post{
 constructor(r,q){this.r=r;this.q=q;this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);this.sc=new T.Scene();this.quad=new T.Mesh(new T.PlaneGeometry(2,2));this.quad.frustumCulled=false;this.sc.add(this.quad);
  const M=(fs,u,o={})=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:'precision highp float;varying vec2 v;'+fs,uniforms:u,depthTest:false,depthWrite:false,...o});
  this.dof=M(`uniform sampler2D t,d;uniform vec2 px;uniform float near,far,foc,ap,mx;
  float lin(vec2 p){float z=texture2D(d,p).x*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
  float coc(float z){return clamp((1./foc-1./z)*ap,-1.,1.);}
  void main(){float zc=lin(v);float cc=abs(coc(zc))*mx;vec3 c=min(texture2D(t,v).rgb,vec3(24.));float tot=1.;float rad=.6;float a=0.;
   for(int i=0;i<TAPS;i++){a+=2.39996;vec2 q=v+vec2(cos(a),sin(a))*px*rad;float zs=lin(q);float cs=abs(coc(zs))*mx;if(zs>zc)cs=clamp(cs,0.,cc*2.);vec3 s=min(texture2D(t,q).rgb,vec3(24.));float m=smoothstep(rad-.7,rad+.7,cs);c+=mix(c/tot,s,m);tot+=1.;rad+=PAS/rad;if(rad>mx)break;}
   gl_FragColor=vec4(c/tot,1.);}`,{t:{value:null},d:{value:null},px:{value:new T.Vector2()},near:{value:1},far:{value:1},foc:{value:60},ap:{value:20},mx:{value:14}},{defines:{TAPS:q.taps||60,PAS:(q.pas||1.6).toFixed(2)}});
  this.bas=M(`uniform sampler2D t;uniform vec2 px;uniform float th;vec3 g(vec2 o){vec3 c=min(texture2D(t,v+o*px).rgb,vec3(18.));if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th*.55,th*1.7,l);}return c;}
  void main(){vec3 c=g(vec2(0))*4.+g(vec2(-1,-1))+g(vec2(1,-1))+g(vec2(-1,1))+g(vec2(1,1));c/=8.;gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:{value:new T.Vector2()},th:{value:0}});
  this.haut=M(`uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(t,v+vec2(-2,0)*px).rgb+texture2D(t,v+vec2(2,0)*px).rgb+texture2D(t,v+vec2(0,2)*px).rgb+texture2D(t,v+vec2(0,-2)*px).rgb+2.*(texture2D(t,v+vec2(-1,1)*px).rgb+texture2D(t,v+vec2(1,1)*px).rgb+texture2D(t,v+vec2(1,-1)*px).rgb+texture2D(t,v+vec2(-1,-1)*px).rgb);gl_FragColor=vec4(c/12.*k,1.);}`,{t:{value:null},px:{value:new T.Vector2()},k:{value:1}},{blending:T.AdditiveBlending,transparent:true});
  this.fin=M(`uniform sampler2D t,b;uniform float expo,bl,vig,temps,nuit,fl,ab;uniform vec2 res,ctr;uniform vec4 cad,om;uniform float ck,ok,som;
  vec3 aces(vec3 x){mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777);mat3 o=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(o*x,0.,1.);}
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+temps)*43758.5453);}
  void main(){vec2 q=v-.5;vec2 e=q*dot(q,q)*ab;vec3 c=vec3(texture2D(t,v+e).r,texture2D(t,v).g,texture2D(t,v-e).b);c+=texture2D(b,v).rgb*bl;c*=expo;
   vec2 w=(v-ctr)*vec2(res.x/res.y,1.);c*=mix(1.,smoothstep(1.55,.25,length(w)),vig);c*=nuit;c=aces(c*1.18)*som;{vec2 z=(v-om.xy)/om.zw;float l=length(z);c*=1.-ok*(1.-smoothstep(.35,1.,l));}{vec2 f=vec2(5.)/res;vec2 i=smoothstep(cad.xy-f,cad.xy+f,v)*(1.-smoothstep(cad.zw-f,cad.zw+f,v));float o=1.-i.x*i.y;vec2 z=max(max(cad.xy-v,v-cad.zw),0.)*vec2(res.x/res.y,1.);c*=1.-ck*o*(.74+.18*smoothstep(0.,.35,length(z)));}c+=fl*vec3(1.,.86,.6);
   c=pow(c,vec3(1./2.2));c+=(h(v*res)-.5)*.018;gl_FragColor=vec4(c,1.);}`,{t:{value:null},b:{value:null},expo:{value:1},bl:{value:.5},vig:{value:.8},temps:{value:0},nuit:{value:1},fl:{value:0},ab:{value:.012},res:{value:new T.Vector2()},ctr:{value:new T.Vector2(.5,.5)},cad:{value:new T.Vector4(0,0,1,1)},ck:{value:0},om:{value:new T.Vector4(.5,.5,1,1)},ok:{value:0},som:{value:1}});
 }
 taille(w,h){const o={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false};this.libere();
  const dt=new T.DepthTexture(w,h);dt.type=T.UnsignedIntType;this.a=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:this.q.msaa,depthTexture:dt});this.f=new T.WebGLRenderTarget(w,h,o);
  this.m=[];let x=w,y=h;for(let i=0;i<this.q.niv;i++){x=Math.max(2,x>>1);y=Math.max(2,y>>1);this.m.push(new T.WebGLRenderTarget(x,y,o))}this.w=w;this.h=h;}
 libere(){[this.a,this.f,...(this.m||[])].forEach(t=>t&&t.dispose())}
 p(m,cible){this.quad.material=m;this.r.setRenderTarget(cible);this.r.render(this.sc,this.cam)}
 rendu(sc,cam,o){const r=this.r;r.setRenderTarget(this.a);r.clear();r.render(sc,cam);let src=this.a.texture;const ac=r.autoClear;r.autoClear=false;
  if(this.q.dof&&o.ap>.01){const u=this.dof.uniforms;u.t.value=src;u.d.value=this.a.depthTexture;u.px.value.set(1/this.w,1/this.h);u.near.value=cam.near;u.far.value=cam.far;u.foc.value=o.foc;u.ap.value=o.ap;u.mx.value=this.h*(this.flou||.017);this.p(this.dof,this.f);src=this.f.texture}
  let s=src,sw=this.w,sh=this.h;this.m.forEach((m,i)=>{const u=this.bas.uniforms;u.t.value=s;u.px.value.set(1/sw,1/sh);u.th.value=i?0:1.15;this.p(this.bas,m);s=m.texture;sw=m.width;sh=m.height});
  for(let i=this.m.length-1;i>0;i--){const u=this.haut.uniforms,m=this.m[i];u.t.value=m.texture;u.px.value.set(.5/m.width,.5/m.height);u.k.value=.92;this.p(this.haut,this.m[i-1])}
  const u=this.fin.uniforms;u.t.value=src;u.b.value=this.m[0].texture;u.res.value.set(this.w,this.h);u.temps.value=o.t%10;u.expo.value=o.expo;u.nuit.value=o.nuit;u.fl.value=o.fl;u.bl.value=o.bl;u.ctr.value.set(o.cx,o.cy);u.ab.value=o.ab;u.som.value=o.som??1;if(o.om){u.om.value.set(o.om[0],o.om[1],o.om[2],o.om[3]);u.ok.value=o.om[4]}if(o.cad){u.cad.value.set(o.cad[0],o.cad[1],o.cad[2],o.cad[3]);u.ck.value=o.cad[4]}this.p(this.fin,null);r.autoClear=ac;}
}
