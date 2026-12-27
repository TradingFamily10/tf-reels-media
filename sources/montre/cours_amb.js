/* le décor de l'accompagnement : la montre Haute Précision, une pièce par semaine terminée.
   Même mode d'emploi que l'ancien décor de bougies (poser, placer, defile, arrivee, depart, fermer) : la leçon n'est ni déplacée ni modifiée. */
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from './node_modules/meshoptimizer/meshopt_decoder_reference.js';
import {matiere} from './matieres.js';
import {Post} from './post.js';
import GLB from './c.glb'; import A0 from './ao0.jpg'; import A1 from './ao1.jpg'; import A2 from './ao2.jpg'; import A3 from './ao3.jpg'; import FOND from './fond.jpg';
const PV={B:[-3.561,5.699],C:[0,0],T3:[5.116,2.278],T4:[8.268,-1.757],E:[5.411,-5.413],AN:[2.1057,-7.0566],BAL:[-1.2,-8.7],RES:[-9.3,-1.9]};
const SPIN={barillet:'B',centre:'C',troisieme:'T3',seconde:'T4',echappement:'E',ancre:'AN',balancier:'BAL',spiral:'BAL',reserve:'RES',heure:'C',minute:'C'};
const RN=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'],RAY=[20.4,17.3,6,4.9,4.4,4.1,2.8,2.6,14.4,4.9,8.2,17.9,20.3],HA=54,CEN=[0,0,PV.B,PV.C,PV.T3,PV.T4,PV.E,PV.AN,0,PV.BAL,0,0,0];
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=t=>{t=cl(t);return t*t*(3-2*t)},ease=t=>1-Math.pow(1-cl(t),3);
const oct=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer};
/* les organes de la montre : c'est là que la caméra s'arrête entre deux parties de la leçon */
const S={
 barillet:{t:[-2.6,5.2],u:11,tilt:-.62,yaw:.34,roll:.10,env:.3},
 rouage:{t:[6.2,.8],u:10,tilt:-.66,yaw:-.36,roll:-.22,env:-.2},
 coeur:{t:[-1.2,-8.2],u:11.5,tilt:-.58,yaw:.22,roll:.06,env:.55},
 echap:{t:[3.2,-6.2],u:9,tilt:-.70,yaw:-.30,roll:.30,env:.1},
 pont:{t:[3.4,9.2],u:12,tilt:-.74,yaw:-.18,roll:-.10,env:.7},
 reserve:{t:[-8.4,-1.8],u:11,tilt:-.60,yaw:.42,roll:.16,env:-.35},
 aiguilles:{t:[1.5,2.6],u:15,tilt:-.98,yaw:.20,roll:.45,env:.4},
 chiffre:{t:null,u:12,tilt:-.80,yaw:-.12,roll:0,env:.2},
 large:{t:[0,0],u:50,tilt:-.52,yaw:-.46,roll:.10,env:0,fov:27},
 eclate:{t:[0,0],u:67,tilt:-1,yaw:0,roll:.3,env:-.4,fov:20,e:1}};
/* les 12 éditions : le métal change à chaque palier (I : semaines 1-2, II : 3-6, III : 7-10, IV : 11-12), le cadran, l'angle et la lumière à chaque semaine */
const METAL={
 jaune:{fond:[1,1,1],cle:[1,.79,.53],dos:[1,.36,.07],poudre:[1,.78,.44]},
 rose:{lu:.72,fond:[1.12,.80,.70],cle:[1,.80,.62],dos:[1,.28,.12],poudre:[1,.66,.50],lunette:[1,.50,.33],orpoli:[1,.54,.37],pont:[1,.55,.38],barillet:[1,.70,.36],or:[1,.70,.32],rose:[1,.72,.36],chiffre:[1,.63,.45],aiguille:[1,.62,.45]},
 acier:{lu:.70,fond:[.58,.78,1.12],cle:[.92,.95,1],dos:[.15,.28,.70],poudre:[.80,.88,1],lunette:[.66,.76,.92],orpoli:[.70,.79,.93],pont:[.60,.70,.86],chiffre:[.84,.93,1],aiguille:[.90,.96,1],platine:[.10,.125,.165],barillet:[1,.70,.34]},
 nuit:{fond:[.92,.78,.62],cle:[1,.79,.53],dos:[1,.36,.07],poudre:[1,.74,.38],lunette:[.060,.055,.052,.20],pont:[.070,.062,.056,.30],platine:[.060,.052,.045],acier:[.42,.40,.38],barillet:[1,.66,.28]}};
const ED=[null,
 {m:'jaune',c:[.055,.048,.040],tilt:-.52,yaw:-.46,roll:.10,env:0},
 {m:'jaune',c:[.012,.085,.046],tilt:-.46,yaw:.44,roll:-.12,env:.45},
 {m:'rose',c:[.125,.012,.020],tilt:-.64,yaw:-.24,roll:.18,env:-.30},
 {m:'rose',c:[.095,.042,.022],tilt:-.40,yaw:-.56,roll:.05,env:.20},
 {m:'rose',c:[.045,.040,.038],tilt:-.60,yaw:.36,roll:-.20,env:-.25},
 {m:'rose',c:[.010,.070,.085],tilt:-.30,yaw:-.30,roll:.14,env:.55},
 {m:'acier',c:[.012,.036,.135],tilt:-.50,yaw:-.50,roll:.12,env:.10},
 {m:'acier',c:[.040,.044,.050],tilt:-.66,yaw:.40,roll:-.10,env:.50},
 {m:'acier',c:[.046,.014,.074],tilt:-.36,yaw:-.40,roll:.20,env:-.35},
 {m:'acier',c:[.012,.080,.055],tilt:-.46,yaw:.46,roll:-.12,env:.30},
 {m:'nuit',c:[.030,.026,.023],tilt:-.56,yaw:-.42,roll:.08,env:.30},
 {m:'nuit',c:[.30,.185,.070],tilt:-.34,yaw:-.28,roll:.05,env:.10,lunette:[1,.68,.29,.12]}];
const CALME=['coeur','rouage','barillet','reserve','echap'];
const K=['tx','ty','u','tilt','yaw','roll','env','fov','e'];
const SUITE=['rouage','coeur','barillet','echap','chiffre','pont','reserve','aiguilles'];
export class Ambiance{
 constructor(cv,o){
  this.cv=cv;this.o={acquis:[],...o};this.mob=innerWidth<800;this.y=this.yc=0;this.clair=.6;this.cl=.6;this.arr=0;this.dep=0;this.noir=1;this.v=0;this.portes=[];this.wp=[];this.k=1;this.nf=0;this.ech=1;this.lent=0;this.hi=new Array(13).fill(0);this.pos=new Array(13).fill(0);this.ang=0;this.vs=0;this.sx=this.sy=0;this.eclat=0;this.fini=false;this.pause=false;this.t=0;
  const moi=this;this.M={coupe(){},tailler(){moi.dim()},ptr:[0,0],f:{noir:{get value(){return moi.noir},set value(x){moi.noir=x;if(!x){moi.sansArr=1;moi.arr=0}}}}};
  const r=this.r=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance',alpha:false,stencil:false});
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.setClearColor(0x050403,1);r.toneMapping=T.NoToneMapping;r.outputColorSpace=T.LinearSRGBColorSpace;
  this.post=new Post(r,this.mob?{msaa:4,niv:5,dof:true,taps:22,pas:2.6}:{msaa:4,niv:6,dof:true,taps:52,pas:2.4});
  this.sc=new T.Scene();this.cam=new T.PerspectiveCamera(27,1,1,700);this.decor();this.montre();this.poser(this.o);this.av=performance.now();this.boucle=this.boucle.bind(this);if(!o.main)this.id=requestAnimationFrame(this.boucle);
 }
 decor(){const sc=this.sc,r=this.r,mob=this.mob;
  {const es=new T.Scene(),P=(w,h,x,y,z,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(...c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)};
   es.add(new T.Mesh(new T.SphereGeometry(60,24,16),new T.MeshBasicMaterial({color:new T.Color(.020,.015,.010),side:T.BackSide})));
   P(34,7,-6,26,16,[1,.90,.74],8);P(5,46,30,2,8,[1,.86,.66],8);P(3.2,40,-31,-2,4,[1,.80,.55],9);P(2.2,34,-24,8,20,[1,.9,.75],4.5);P(16,16,12,10,34,[1,.88,.70],1.7);P(24,3,4,-28,14,[1,.66,.34],4.2);P(8,8,-14,-10,34,[1,.75,.48],.9);P(50,20,0,6,-40,[1,.72,.42],.35);
   const pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(es,.012,.1,200).texture;pm.dispose();sc.environmentIntensity=1.05}
  const k=this.key=new T.SpotLight(0xffe6c0,9000,0,.42,.6,2);k.castShadow=true;k.shadow.mapSize.set(mob?1024:2048,mob?1024:2048);k.shadow.camera.near=30;k.shadow.camera.far=170;k.shadow.bias=-.0006;k.shadow.normalBias=.05;k.shadow.radius=3;sc.add(k,k.target);
  const b=this.dos=new T.PointLight(0xffa24a,2600,0,2);b.position.set(36,-24,-14);sc.add(b);
  this.tl=new T.TextureLoader();
  this.fond=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({uniforms:{t:{value:this.tl.load(FOND)},k:{value:.5},c:{value:new T.Color(1,1,1)}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;uniform float k;uniform vec3 c;varying vec2 v;void main(){vec3 q=pow(texture2D(t,v).rgb,vec3(2.0));float g=smoothstep(0.,.12,v.x)*smoothstep(1.,.88,v.x)*smoothstep(0.,.18,v.y);gl_FragColor=vec4(q*c*k*g+vec3(.0022,.0017,.0011),1.);}',depthWrite:false}));sc.add(this.fond);
  const N=mob?120:320,pg=new T.BufferGeometry(),pp=new Float32Array(N*3),ps=new Float32Array(N);for(let i=0;i<N;i++){pp[i*3]=(Math.random()-.5)*2;pp[i*3+1]=Math.random();pp[i*3+2]=(Math.random()-.5)*2;ps[i]=Math.random()}
  pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('s',new T.BufferAttribute(ps,1));
  this.dust=new T.Points(pg,new T.ShaderMaterial({uniforms:{t:{value:0},px:{value:1},d:{value:80},w:{value:40},h:{value:20},c:{value:new T.Color(1,.78,.44)}},vertexShader:'attribute float s;uniform float t,px,d,w,h;varying float a;void main(){vec3 p=position;p.x=p.x*w+sin(t*.07*(.5+s)+s*40.)*.05*w;p.y=(fract(p.y+t*(.006+.012*s))-.5)*2.4*h;p.z*=w*.6;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float z=-m.z;float c=abs(1./z-1./d)*d;float sz=(.0016+.003*s*s)*h*px/z+c*px*.012;gl_PointSize=clamp(sz,1.2,px*.05);a=(.35+.65*s)*clamp(pow((.0018+.0036*s)*h*px/z/gl_PointSize,1.6),.012,1.)*(.55+.45*sin(t*(.4+s)+s*60.));}',fragmentShader:'varying float a;uniform vec3 c;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c*a*.8*smoothstep(.5,.32,r),1.);}',blending:T.AdditiveBlending,transparent:true,depthWrite:false}));this.dust.frustumCulled=false;sc.add(this.dust)}
 montre(){const rac=this.rac=new T.Group(),tour=this.tour=new T.Group();rac.add(tour);this.sc.add(rac);const P=this.P=[],US=this.US=[],sp=this.sp={};this.lum={};
  for(let i=0;i<=12;i++){const g=new T.Group();tour.add(g);P.push(g);US.push({uInv:{value:new T.Matrix4()},uPart:{value:new T.Matrix4()},uAss:{value:1},uHi:{value:0},uTr:{value:1}})}
  const ao=[A0,A1,A2,A3].map(u=>this.tl.load(u)),canal=i=>{if(i<1||i>11)return{tex:{value:ao[3]},ch:{value:new T.Vector4(0,0,1,0)}};const k=i-1,c=[0,0,0,0];c[k%3]=1;return{tex:{value:ao[k/3|0]},ch:{value:new T.Vector4(...c)}}};
  const ld=new GLTFLoader();ld.setMeshoptDecoder(MeshoptDecoder);
  ld.parse(oct(GLB),'',g=>{if(this.fini)return;const mats={},L=[];g.scene.updateMatrixWorld(true);g.scene.traverse(m=>{if(m.isMesh)L.push(m)});
   L.forEach(m=>{let n=m,nom='';while(n&&!/^\d\d__/.test(nom=n.name||''))n=n.parent;const [ps,spin,mat]=nom.split('__'),pi=+ps,cle=pi+'|'+mat+'|'+spin,pv=SPIN[spin]?PV[SPIN[spin]]:[0,0],nn=/^n(\d\d)$/.exec(spin);
    if(!mats[cle]){const em={value:0};mats[cle]=matiere(mat,{...US[pi],uEm:em,uPiv:{value:new T.Vector2(...pv)}},canal(pi),{leger:this.mob});if(nn)this.lum[+nn[1]]=em;(this.mat=this.mat||[]).push([mat,mats[cle],mats[cle].color.clone(),mats[cle].roughness])}
    const M=m.matrixWorld.clone(),k=new T.Mesh(m.geometry,mats[cle]);k.castShadow=k.receiveShadow=true;let par=P[pi];
    if(SPIN[spin]){if(!sp[spin]){const gg=new T.Group();gg.position.set(pv[0],pv[1],0);P[pi].add(gg);sp[spin]=gg}par=sp[spin];M.premultiply(new T.Matrix4().makeTranslation(-pv[0],-pv[1],0))}
    k.applyMatrix4(M);par.add(k)});this.etiquettes();this.teinte();this.pret=true},e=>{console.warn('montre',e);this.o.tropLent&&this.o.tropLent()})}
 etiquettes(){this.et=RN.map((n,i)=>{const c=document.createElement('canvas');c.width=c.height=160;const t=new T.CanvasTexture(c);t.anisotropy=4;const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthTest:false,opacity:0}));s.renderOrder=9;const l=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3(1,0,0)]),new T.LineBasicMaterial({color:0xC9A35A,transparent:true,opacity:0}));this.rac.add(s,l);const des=()=>{const x=c.getContext('2d');x.clearRect(0,0,160,160);x.strokeStyle='#C9A35A';x.lineWidth=3;x.beginPath();x.arc(80,80,64,0,7);x.fillStyle='rgba(8,7,5,.82)';x.fill();x.stroke();x.fillStyle='#F3E3BC';x.font='500 '+(n.length>3?42:56)+'px "Bodoni Moda Variable","Bodoni Moda",Didot,Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText(n,80,84);t.needsUpdate=true};des();if(document.fonts)document.fonts.load('500 50px "Bodoni Moda Variable"').then(des,()=>{});return{s,l}})}
 /* l'édition de la semaine affichée */
 teinte(){const e=ED[this.o.sem||0]||ED[1],m=METAL[e.m];this.ed=e;this.fond.material.uniforms.c.value.setRGB(...m.fond);this.dust.material.uniforms.c.value.setRGB(...m.poudre);this.key.color.setRGB(...m.cle);this.dos.color.setRGB(...m.dos);for(const [n,k,c,r] of this.mat||[]){const v=n==='cadran'?e.c:e[n]||m[n];if(v)k.color.setRGB(v[0],v[1],v[2]);else k.color.copy(c);k.roughness=v&&v[3]||r}}
 /* ---------- la leçon affichée ---------- */
 poser(o){Object.assign(this.o,o);const s=this.o.sem||0,f=this.o.fam||'x';this.grand=f==='o';this.calme=f==='e';this.recit=s>0&&(f==='o'||f==='l');this.y=this.yc=0;this.portes=[];this.wp=[];this.saute=1;this.dep=0;this.teinte();this.lieux();this.etat(this.o.acquis||[],true)}
 /* une pièce par semaine terminée ; une pièce qui vient d'être gagnée se pose sous les yeux de l'élève */
 etat(a,net){const av=this.acquis||[];this.acquis=a;for(let i=1;i<=12;i++){if(net)this.pos[i]=a[i]?1:0;else if(a[i]&&!av[i]){this.eclat=1.4;this.gagne=i;this.o.porte&&this.o.porte()}}}
 pose(n){const p=S[n],w=((this.o.sem||12)*-Math.PI/6)+Math.PI/2,t=p.t||[Math.cos(w)*15.4,Math.sin(w)*15.4],m=this.H9()?1.45:1;const g=n==='large'&&this.ed||p;return{tx:t[0],ty:t[1],u:p.u*(n==='large'||n==='eclate'?1:m),tilt:g.tilt,yaw:g.yaw,roll:p.t?g.roll:Math.PI/2-w,env:g.env,fov:p.fov||30,e:p.e||0,nom:n}}
 H9(){return innerHeight>innerWidth}
 lieux(){const s=this.o.sem||0,f='oedlrgcpxmf'.indexOf(this.o.fam),n=this.portes.length,d=(s*3+f*2+(this.o.n||0))%SUITE.length,l=[];
  l.push({f:0,p:this.pose(this.grand?'large':this.calme?CALME[Math.max(0,s-1)%5]:SUITE[d]),hero:1});this.portes.forEach((q,i)=>l.push({f:q.f,p:this.pose(SUITE[(d+1+i)%SUITE.length])}));l.push({f:1,p:this.pose(this.recit?'eclate':this.calme?CALME[Math.max(0,s-1)%5]:'large'),fin:1});this.wp=l}
 placer(l,k){this.k=k;const c=l.length!==this.portes.length||l.some((f,i)=>Math.abs(f-this.portes[i].f)>.004);if(!c)return;const v=this.portes.map(p=>p.vu);this.portes=l.slice(0,40).map((f,i)=>({f,vu:v[i]||false}));this.lieux()}
 defile(y){this.y=cl(y)}
 arrivee(d=2.6){this.yc=this.y;this.dep=0;this.saute=1;if(this.o.doux){this.noir=0;return Promise.resolve()}this.noir=1;this.arr=1;this.darr=d;this.tarr=null;return Promise.resolve()}
 depart(d=.8){this.ddep=d;this.tdep=this.t}
 /* ---------- la caméra ---------- */
 vue(dt){const l=this.wp,y=this.yc;let i=0;while(i<l.length-2&&y>=l[i+1].f)i++;const a=l[i],b=l[i+1]||a,q=(y-a.f)/Math.max(1e-4,b.f-a.f),der=b.fin,s=ss(der?(q-.55)/.35:(q-.30)/.40),V={};for(const k of K)V[k]=k==='u'?Math.exp(lerp(Math.log(a.p.u),Math.log(b.p.u),s)):lerp(a.p[k],b.p[k],s);
  if(!a.hero&&!der)V.u*=1+.45*Math.sin(Math.PI*s);const lect=1-ss((this.cl-.22)/.66),cote=(i%2?-1:1);V.hero=a.hero?1-s:0;V.fin=der?s:0;V.lect=lect*(1-V.fin*.85)*(this.grand?1-V.hero:1);V.port=this.H9();
  V.px=.5+(V.port?0:cote*lerp(.02,.40,V.lect))*(1-V.hero*(this.grand?1:0))*(1-V.fin);V.py=.5;V.i=i;
  if(this.recit&&V.fin){V.px=lerp(V.px,V.port?.56:.83,V.fin);V.py=lerp(V.py,V.port?.30:.50,V.fin);V.u*=lerp(1,V.port?1.62:1.06,V.fin)}
  else if(V.fin){V.px=lerp(V.px,V.port?.5:.87,V.fin);V.u*=lerp(1,V.port?1.15:1.12,V.fin)}
  if(this.grand&&V.hero>0){const c=this.o.cadran&&this.o.cadran();if(c&&c.w>20){const L=c.w*(V.port?1.42:2.05);this.anc={x:(c.x+c.w/2+(V.port?0:c.w*.22))/innerWidth,y:(c.y+c.h/2)/innerHeight,u:41/L*innerHeight}}const A=this.anc||{x:V.port?.5:.72,y:.42,u:58};V.px=lerp(V.px,A.x,V.hero);V.py=lerp(V.py,A.y,V.hero);V.u=Math.exp(lerp(Math.log(V.u),Math.log(A.u),V.hero))}
  return V}
 rouages(t,dt){const dv=cl((this.yc-(this.yp??this.yc))*9,-1,1);this.yp=this.yc;this.vs=lerp(this.vs,dv/Math.max(dt,.001),1-Math.exp(-dt*5));this.v=Math.abs(this.vs);
  const b=t*5,k=Math.floor(b),f=b-k,pas=(k+ss(cl(f*4)))*(Math.PI*2/30);this.ang+=this.vs*dt*.8;const aE=-pas-this.ang,ph=(A,Bp)=>Math.atan2(Bp[1]-A[1],Bp[0]-A[0]),inv=(z1,z2,A,Bp,th)=>{const p=ph(A,Bp);return p-((th-p-Math.PI+Math.PI/z2)*z2/z1)};
  const a4=inv(50,8,PV.T4,PV.E,aE),a3=inv(54,10,PV.T3,PV.T4,a4),aC=inv(60,10,PV.C,PV.T3,a3),aB=inv(72,12,PV.B,PV.C,aC),sp=this.sp,Z=(n,a)=>{if(sp[n])sp[n].rotation.z=a};Z('echappement',aE);Z('seconde',a4);Z('troisieme',a3);Z('centre',aC);Z('barillet',aB);
  const os=Math.sin(b*Math.PI);Z('balancier',os*2.5+.3);if(sp.spiral){sp.spiral.rotation.z=os*.5;const z=1+.045*os;sp.spiral.scale.set(z,z,1)}Z('ancre',(k%2?1:-1)*.055);
  const s=this.o.sem;if(s){Z('heure',Math.PI/2-s*Math.PI/6);Z('minute',Math.PI/2)}else{const n=new Date(),mi=n.getMinutes()+n.getSeconds()/60;Z('minute',Math.PI/2-mi*Math.PI/30);Z('heure',Math.PI/2-(n.getHours()%12+mi/60)*Math.PI/6)}
  const pl=this.acquis.filter(Boolean).length;Z('reserve',(225-270*(1-pl/12))*Math.PI/180);for(let i=1;i<=12;i++)if(this.lum[i])this.lum[i].value=lerp(this.lum[i].value,this.acquis[i]?.34:s===i?.42+.20*Math.sin(t*2.2):0,1-Math.exp(-dt*3))}
 dim(){const a=innerWidth,b=innerHeight;if(!a||!b)return;let k=Math.min(devicePixelRatio||1,this.mob?1.6:1.5)*this.ech;k=Math.min(k,Math.sqrt((this.mob?1.2e6:3.2e6)/(a*b)));const x=Math.max(2,Math.round(a*k)),y=Math.max(2,Math.round(b*k));if(x===this.w&&y===this.h)return;this.w=x;this.h=y;this.r.setPixelRatio(1);this.r.setSize(x,y,false);this.post.taille(x,y)}
 image(dt){this.dim();const t=this.t+=dt,doux=this.o.doux;this.yc+=(this.y-this.yc)*(this.saute?1:Math.min(1,dt*3.6));this.cl+=((this.arr||this.dep?1:cl(this.clair??1))-this.cl)*(this.saute?1:Math.min(1,dt*2.8));
  if(this.arr){if(this.tarr==null)this.tarr=t;const u=cl((t-this.tarr)/this.darr);this.arr=Math.pow(1-u,3);this.noir=1-ss(u*2.4);if(u>=1)this.arr=0}
  if(this.tdep!=null){const u=cl((t-this.tdep)/this.ddep);this.dep=u*u;this.noir=ss((u-.45)/.5);if(u>=1&&t-this.tdep>3)this.tdep=null,this.dep=0,this.noir=0}else this.dep=0;
  this.eclat*=Math.exp(-dt*1.5);this.rouages(t,dt);const V=this.vue(dt);this.saute=0;const p=this.M.ptr;this.sx=lerp(this.sx,p[0],1-Math.exp(-dt*3));this.sy=lerp(this.sy,p[1],1-Math.exp(-dt*3));
  const iw=innerWidth,ih=innerHeight,cam=this.cam;cam.fov=V.fov+this.dep*26;cam.aspect=this.w/this.h;const tg=Math.tan(cam.fov*Math.PI/360),u=V.u*(1+this.arr*1.3)*(1-this.dep*.7),dist=u/(2*tg);
  const haut=V.e*HA,rec=this.recit?ss(V.fin*1.6):0,bas=this.acquis.every((x,i)=>!i||x)?rec:0;cam.near=Math.max(.5,dist-70);cam.far=dist+420;cam.position.set(0,0,dist);cam.updateProjectionMatrix();cam.projectionMatrix.elements[8]=-(V.px*2-1);cam.projectionMatrix.elements[9]=V.py*2-1;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  const am=doux?0:lerp(1,.45,V.lect);this.rac.rotation.set(V.tilt+bas*.42+this.sy*.07*am+Math.sin(t*.23)*.012*am,V.yaw+this.sx*.11*am+Math.sin(t*.17)*.022*am,this.arr*.35);
  const ro=V.roll+(V.e>.3&&!doux?Math.sin(t*.12)*.2*V.e:0)+(doux?0:V.lect*Math.sin(t*.05)*.05),c=Math.cos(ro),s=Math.sin(ro);this.tour.rotation.z=ro;
  let top=0;const lb=i=>i<1?0:1-ease(this.pos[i]);for(let i=1;i<=12;i++)top=Math.max(top,i*(HA/12)*lb(i));top*=V.e;this.tour.position.set(-(V.tx*c-V.ty*s),-(V.tx*s+V.ty*c),-lerp(3.2,top*.5,ss(V.e*4)));
  for(let i=0;i<=12;i++){const l=lb(i),moi=rec>.05&&this.o.sem===i&&i>0;this.pos[i]=lerp(this.pos[i],this.acquis[i]?1:0,1-Math.exp(-dt*(this.gagne===i?1.1:2.4)));this.hi[i]=lerp(this.hi[i],moi?1:0,1-Math.exp(-dt*5));const P=this.P[i],pv=CEN[i],e=V.e*l;P.position.set(0,0,e*i*(HA/12)*(1+.0*i));
   if(pv){const z=1+(i<8?.62:.12)*e;P.scale.setScalar(z);P.position.x=pv[0]*(1-z)-pv[0]*.62*e*z;P.position.y=pv[1]*(1-z)-pv[1]*.62*e*z;P.position.z-=(z-1)*1.5}
   const G=this.US[i];G.uAss.value=1-ss(V.e*5)*(i<1?0:l);G.uHi.value=this.hi[i]*(.55+.25*Math.sin(t*2.2))*l+(this.gagne===i?this.eclat*1.5:0);G.uTr.value=lerp(1,lerp(i?.42:1,1,Math.max(this.hi[i],1-l)),rec)}
  this.rac.updateMatrixWorld(true);for(let i=0;i<=12;i++){this.US[i].uPart.value.copy(this.P[i].matrixWorld);this.US[i].uInv.value.copy(this.P[i].matrixWorld).invert()}
  this.et.forEach((q,j)=>{const i=j+1,op=rec*ss((V.e-.6)*4)*lb(i)*lerp(.45,1,this.hi[i]);q.s.visible=q.l.visible=op>.01;if(!q.s.visible)return;const P=this.P[i],z=P.position.z+this.tour.position.z,x=-25,R=RAY[i],sz=(V.port?4.8:3.6)*(1+.35*this.hi[i]);q.s.position.set(x,0,z);q.s.scale.set(sz,sz,1);q.s.material.opacity=op;const pv=[[0,0],PV.B,PV.C,PV.T3,PV.T4,PV.E,PV.AN,[0,0],PV.BAL,PV.BAL,[0,0],[0,0]][j],z9=P.scale.x,X=pv[0]*z9+P.position.x,Y=pv[1]*z9+P.position.y,a=q.l.geometry.attributes.position;a.setXYZ(0,x+sz*.42,0,z);a.setXYZ(1,X*c-Y*s-R*z9*(i===8?.85:i===10?.7:.96),0,z);a.needsUpdate=true;q.l.material.opacity=op*.6});
  const E=cam.projectionMatrix.elements,fh=(dist+190)*tg*2,fw=Math.max(fh*cam.aspect*1.25,fh*2.22);this.fond.scale.set(fw,fw*9/16,1);this.fond.position.set(E[8]*fh*cam.aspect*.5-this.sx*4,E[9]*fh*.5+this.sy*3,-190);this.fond.material.uniforms.k.value=lerp(.75,.35,V.lect);
  const D=this.dust;D.position.set(E[8]*dist*tg*cam.aspect,E[9]*dist*tg,0);const U=D.material.uniforms;U.t.value=doux?0:t;U.px.value=this.h/(2*tg);U.d.value=dist;U.w.value=u*cam.aspect*.75;U.h.value=u*.62;
  this.key.position.set(-30+this.sx*26,46-this.sy*20,62);this.sc.environmentRotation.set(this.sy*.08+V.env*.25,V.env+this.sx*.28+(doux?0:Math.sin(t*.13)*.05),V.env*.3);
  const base=this.calme?.40:1,nuit=lerp(base,this.calme?.16:.30,V.lect)*(1-this.noir)*(this.grand||!V.hero?1:lerp(1,.62,V.hero)),fl=cl(V.lect*1.2+(this.calme?.75:0)+(this.grand?0:V.hero*.85))*(1-V.fin);this.flou=fl;
  this.post.dof.uniforms.mx.value=1;this.post.flou=lerp(.012,.030,fl);this.post.rendu(this.sc,cam,{ap:lerp(V.u>30?7:4.5,34,fl)+this.dep*20,foc:dist*lerp(1,.62,fl),t,expo:lerp(1,.74,V.e)*(1+this.eclat*.22),som:lerp(1,(this.calme?.34:.46)*(METAL[this.ed.m].lu||1),Math.max(V.lect,this.calme?1:0))*(this.grand||this.calme?1:lerp(1,.44,V.hero*(1-V.lect))),nuit,fl:0,bl:this.mob?.15:.22,cx:V.px,cy:1-V.py,ab:.006+this.dep*.05+this.arr*.03});
  for(const q of this.portes){const f=this.yc>q.f;if(f!==q.vu){q.vu=f;if(f&&this.nf>40&&!this.arr){this.eclat=Math.max(this.eclat,.5);this.o.porte&&this.o.porte()}}}
  this.V=V;this.nf++}
 regle(){const gl=this.r.getContext(),px=new Uint8Array(4),m=()=>{const a=performance.now();this.image(.0001);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);return performance.now()-a};m();const c=Math.min(m(),m(),m());this.cout=c;this.ech=cl(Math.sqrt(11/(c/(this.ech*this.ech))),.42,1);if(this.ech>.93)this.ech=1;return c}
 boucle(n){if(this.fini)return;this.id=requestAnimationFrame(this.boucle);const br=n-this.av;if(document.hidden||this.pause||!this.pret){this.av=n;return}
  const cal=this.v<.02&&!this.arr&&!this.dep&&this.eclat<.02;if(br<(cal?(this.cl<.2?(this.mob?64:40):this.mob?30:15):this.mob?14:7))return;if(this.o.doux&&cal&&this.nf>30&&br<250)return;this.av=n;this.image(Math.min(.05,br/1000));this.o.image&&this.o.image();
  if(this.nf===6||this.nf===80||this.nf===300){const c=this.regle();if(this.nf>80&&this.ech<=.42&&c>70&&this.o.tropLent){this.o.tropLent();return}}
  if(this.nf>30&&!cal&&br<300){this.lent+=(br-this.lent)*.06;if(++this.ns%150===0&&this.lent>28)this.regle()}}
 fermer(){this.fini=true;cancelAnimationFrame(this.id);try{this.post.libere();this.r.dispose();this.r.forceContextLoss()}catch(e){}}
}
Ambiance.prototype.ns=0;
