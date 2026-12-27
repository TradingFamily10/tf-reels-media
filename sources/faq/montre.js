/* la montre Haute Précision, posée au sommet de la tour */
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from './node_modules/meshoptimizer/meshopt_decoder_reference.js';
import {matiere} from './matieres.js';
const PV={B:[-3.561,5.699],C:[0,0],T3:[5.116,2.278],T4:[8.268,-1.757],E:[5.411,-5.413],AN:[2.1057,-7.0566],BAL:[-1.2,-8.7],RES:[-9.3,-1.9]},SPIN={barillet:'B',centre:'C',troisieme:'T3',seconde:'T4',echappement:'E',ancre:'AN',balancier:'BAL',spiral:'BAL',reserve:'RES',heure:'C',minute:'C'};
const lerp=(a,b,t)=>a+(b-a)*t,cl=x=>Math.min(1,Math.max(0,x)),ss=t=>{t=cl(t);return t*t*(3-2*t)},oct=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer};
export class Montre{
 constructor(tour,D){this.g=new T.Group();this.g.scale.setScalar(.462);this.P=[];this.US=[];this.sp={};this.lum={};this.h=0;const tl=new T.TextureLoader(),ao=D.ao.map(u=>tl.load(u)),canal=i=>{if(i<1||i>11)return{tex:{value:ao[3]},ch:{value:new T.Vector4(0,0,1,0)}};const k=i-1,c=[0,0,0,0];c[k%3]=1;return{tex:{value:ao[k/3|0]},ch:{value:new T.Vector4(...c)}}};
  for(let i=0;i<=12;i++){const g=new T.Group();this.g.add(g);this.P.push(g);this.US.push({uInv:{value:new T.Matrix4()},uPart:{value:new T.Matrix4()},uAss:{value:1},uHi:{value:0},uTr:{value:1}})}
  const ld=new GLTFLoader();ld.setMeshoptDecoder(MeshoptDecoder);this.pret=new Promise((ok,non)=>ld.parse(oct(D.glb),'',g=>{const mats={},L=[],sp=this.sp;g.scene.updateMatrixWorld(true);g.scene.traverse(m=>{if(m.isMesh)L.push(m)});
   L.forEach(m=>{let n=m,nom='';while(n&&!/^\d\d__/.test(nom=n.name||''))n=n.parent;const [ps,spin,mat]=nom.split('__'),pi=+ps,cle=pi+'|'+mat+'|'+spin,pv=SPIN[spin]?PV[SPIN[spin]]:[0,0],nn=/^n(\d\d)$/.exec(spin);if(!mats[cle]){const em={value:0};mats[cle]=matiere(mat,{...this.US[pi],uEm:em,uPiv:{value:new T.Vector2(...pv)}},canal(pi),{leger:tour.mob});if(nn)this.lum[+nn[1]]=em}
    const M=m.matrixWorld.clone(),k=new T.Mesh(m.geometry,mats[cle]);k.castShadow=k.receiveShadow=true;let par=this.P[pi];if(SPIN[spin]){if(!sp[spin]){const gg=new T.Group();gg.position.set(pv[0],pv[1],0);this.P[pi].add(gg);sp[spin]=gg}par=sp[spin];M.premultiply(new T.Matrix4().makeTranslation(-pv[0],-pv[1],0))}k.applyMatrix4(M);par.add(k)});
   const b=new T.Box3().setFromObject(this.g);this.bas=b.min.z;this.g.position.z=2.75-b.max.z+.55;tour.haut.add(this.g);ok(this)},non))}
 image(dt,M){const h=M.m.h;this.g.visible=M.u>8.2||M.m.h>.01||M.m.a>.01||M.film;if(!this.g.visible)return;this.t=(this.t||0)+dt;const t=this.t,sp=this.sp;this.marche=lerp(this.marche||0,h>.9?1:0,1-Math.exp(-dt*1.2));
  const b=(this.b=(this.b||0)+dt*5*this.marche),k=Math.floor(b),f=b-k,pas=(k+ss(Math.min(1,f*4)))*(Math.PI*2/30),aE=-pas,ph=(A,B)=>Math.atan2(B[1]-A[1],B[0]-A[0]),inv=(z1,z2,A,B,th)=>{const p=ph(A,B);return p-((th-p-Math.PI+Math.PI/z2)*z2/z1)},a4=inv(50,8,PV.T4,PV.E,aE),a3=inv(54,10,PV.T3,PV.T4,a4),aC=inv(60,10,PV.C,PV.T3,a3),aB=inv(72,12,PV.B,PV.C,aC),Z=(n,a)=>{if(sp[n])sp[n].rotation.z=a};Z('echappement',aE);Z('seconde',a4);Z('troisieme',a3);Z('centre',aC);Z('barillet',aB);
  const os=Math.sin(b*Math.PI)*this.marche;Z('balancier',os*2.5+.3);if(sp.spiral){sp.spiral.rotation.z=os*.5;const z=1+.045*os;sp.spiral.scale.set(z,z,1)}Z('ancre',(k%2?1:-1)*.055*this.marche);
  const e=ss((h-.45)/.55),H=lerp(-13.84,0,e);Z('heure',Math.PI/2-H*Math.PI/6);Z('minute',Math.PI/2-H*Math.PI*2);Z('reserve',lerp(-45,225,e)*Math.PI/180);for(let i=1;i<=12;i++)if(this.lum[i])this.lum[i].value=lerp(this.lum[i].value,h>.3&&M.lev[i-1]>.85?.55:0,1-Math.exp(-dt*4));
  this.g.updateWorldMatrix(true,true);const q=new T.Quaternion();for(let i=0;i<=12;i++){const w=this.P[i].matrixWorld;this.US[i].uPart.value.makeRotationFromQuaternion(q.setFromRotationMatrix(w.clone().scale(new T.Vector3(1/.462,1/.462,1/.462))));this.US[i].uInv.value.copy(w).invert()}}
}
