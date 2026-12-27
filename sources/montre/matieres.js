import * as T from 'three';
// fini : 0 poli, 1 côtes de Genève, 2 perlage, 3 cerclé, 4 soleil
const M={or:[[1,.66,.26],.24,3,.6],orpoli:[[1,.70,.30],.13,0,0],rose:[[1,.55,.33],.22,3,.6],acier:[[.70,.68,.65],.2,3,.35],platine:[[.15,.135,.115],.34,2,.75],barillet:[[1,.68,.31],.3,3,.8],pont:[[1,.69,.32],.27,1,.55],noir:[[.012,.01,.008],.5,0,0],noirpoli:[[.10,.092,.082],.16,0,0],cadran:[[.055,.048,.040],.36,4,.75],chiffre:[[1,.76,.40],.33,0,0],aiguille:[[1,.75,.38],.13,0,0],lunette:[[1,.68,.29],.12,0,0],bleu:[[.07,.17,.46],.22,0,0],rubis:[[.55,.004,.03],.04,5,0]};
const PARS=`varying vec3 vA;varying vec3 vNA;uniform mat4 uInv;uniform mat4 uPart;`;
export function matiere(nom,U,ao,cible){const [c,r,f,an]=M[nom]||M.or;const rub=nom==='rubis';
 const m=new T.MeshPhysicalMaterial({color:new T.Color(...c),roughness:r,metalness:rub?0:1,envMapIntensity:rub?1.6:1});
 if(rub){m.ior=1.76;m.specularIntensity=1}
 if(an&&!cible.leger)m.anisotropy=an;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uAO:ao.tex,uCh:ao.ch});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+PARS).replace('#include <project_vertex>','#include <project_vertex>\nmat4 MM=uInv*modelMatrix;vA=(MM*vec4(transformed,1.)).xyz;vNA=normalize(mat3(MM)*objectNormal);');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
${PARS}uniform sampler2D uAO;uniform vec4 uCh;uniform float uAss,uHi,uEm,uTr;uniform vec2 uPiv;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
vec2 gFini=vec2(0.);vec2 gT=vec2(1.,0.);float gAo=1.;float gR=0.;`)
  .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 float plat=smoothstep(.93,.995,abs(vNA.z));
 gAo=mix(1.,dot(texture2D(uAO,vA.xy/42.+.5),uCh),uAss);
 {vec2 p=vA.xy;float fw=length(fwidth(p));
 #if FINI==1
  vec2 d=vec2(cos(.62),sin(.62));float u=dot(p,d)/1.32,w=dot(p,vec2(-d.y,d.x));float s=fract(u)-.5;float id=floor(u);
  float fin=(ns(vec2(u*95.,w*1.1+id*7.))-.5)*(1.-smoothstep(.01,.05,fw));
  gFini=d*(s*.62+fin*.05)*plat;gT=vec2(-d.y,d.x);gR=.03*plat;
  float jo=smoothstep(.5,.5-max(.035,fw*1.2),abs(s));diffuseColor.rgb*=mix(1.,mix(.45,1.,jo),plat);
 #elif FINI==2
  float e=1.02;vec2 g=p/e;float best=-1e6;vec2 bc=vec2(.01,0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 c=floor(g)+vec2(float(i),float(j));vec2 ce=(c+.5+vec2(mod(c.y,2.)*.5,0.))*e;float dd=length(p-ce);float pr=c.y*100.+c.x;if(dd<.80&&pr>best){best=pr;bc=p-ce;}}
  float rr=length(bc);vec2 dr=bc/max(rr,1e-4);float fin=(ns(vec2(rr*34.,best))-.5)*(1.-smoothstep(.012,.06,fw));
  gFini=(dr*fin*.34+dr*(rr-.4)*.20)*plat*(1.-.8*smoothstep(.06,.30,fw));gT=dr;gR=.03*plat;
 #elif FINI==3
  vec2 q=p-uPiv;float rr=length(q);vec2 dr=q/max(rr,1e-4);float fin=(ns(vec2(rr*46.,atan(q.y,q.x)*2.))-.5)*(1.-smoothstep(.01,.05,fw));gFini=dr*fin*.12*plat;gT=dr;
 #elif FINI==4
  vec2 q=p-uPiv;float rr=length(q);vec2 dr=q/max(rr,1e-4);float a=atan(q.y,q.x);float fin=(ns(vec2(a*rr*26.,rr*.7))-.5)*(1.-smoothstep(.012,.06,fw));gFini=vec2(-dr.y,dr.x)*fin*.16*plat;gT=vec2(-dr.y,dr.x);
 #endif
 }roughnessFactor=clamp(roughnessFactor+gR,.03,1.);`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 mat3 VP=mat3(viewMatrix)*mat3(uPart);normal=normalize(normal+VP*vec3(gFini,0.));`)
  .replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
 #ifdef USE_ANISOTROPY
 {vec3 tv=normalize(VP*vec3(gT,0.));tv=normalize(tv-normal*dot(tv,normal));material.anisotropy*=max(plat,.0001);material.anisotropyT=tv;material.anisotropyB=normalize(cross(normal,tv));}
 #endif`)
  .replace('#include <aomap_fragment>',`float oc=clamp(gAo,0.,1.);reflectedLight.indirectDiffuse*=oc;reflectedLight.indirectSpecular*=mix(oc,1.,.06);reflectedLight.directDiffuse*=mix(.4,1.,oc);reflectedLight.directSpecular*=mix(.25,1.,oc);`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 float ndv=abs(dot(normalize(vViewPosition),normal));float fr=pow(1.-ndv,2.6);
 ${rub?'totalEmissiveRadiance+=vec3(1.,.02,.07)*(.05+.42*ndv*ndv)*mix(.4,1.,gAo);':''}
 totalEmissiveRadiance+=vec3(1.,.70,.32)*(uEm*(.35+.65*ndv)+uHi*(.05+fr*1.5));`)
  .replace('#include <opaque_fragment>',`outgoingLight*=uTr;
#include <opaque_fragment>`);
 };m.defines={...m.defines,FINI:f};m.customProgramCacheKey=()=>'tf'+f+(rub?'r':'')+(cible.leger?'l':'');return m}
