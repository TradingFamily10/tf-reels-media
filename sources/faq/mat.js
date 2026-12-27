import * as T from 'three';
/* fini : 0 rien, 1 ébène de Macassar, 2 velours, 3 papier, 4 cuir, 5 métal brossé */
const M={ebene:[[.030,.014,.0065],.20,0,1],laque:[[.006,.0055,.005],.12,0,0],noir:[[.006,.005,.004],.8,0,0],bois:[[.085,.036,.014],.34,0,1],velours:[[.040,.0035,.0055],.95,0,2],or:[[1,.70,.32],.26,1,5],orpoli:[[1,.70,.31],.135,1,0],rose:[[1,.56,.35],.20,1,5],acier:[[.70,.68,.66],.18,1,5],carte:[[.62,.52,.36],.7,0,3],papier:[[.80,.71,.55],.75,0,3],cuir:[[.045,.012,.008],.42,0,4],cire:[[.30,.006,.010],.26,0,0],email:[[.86,.79,.66],.10,0,0],noirpoli:[[.012,.010,.009],.2,0,0],rubis:[[.55,.004,.03],.05,0,0]};
export function matiere(nom,U={}){const [c,r,met,f]=M[nom]||M.or,u={uLum:{value:0},uDec:{value:new T.Vector3()},uVoile:{value:1},...U};
 const m=new T.MeshStandardMaterial({color:new T.Color(...c),roughness:r,metalness:met});m.userData.u=u;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute vec4 color;varying float vAo;varying vec3 vP;uniform vec3 uDec;`).replace('#include <begin_vertex>',`#include <begin_vertex>
vAo=color.r;vP=position+uDec;
#ifdef USE_INSTANCING
vP+=vec3(instanceMatrix[3].xyz)*vec3(3.1,1.7,.9);
#endif`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying float vAo;varying vec3 vP;uniform float uLum,uVoile;
float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec2 gB=vec2(0.);`).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
#if FINI==1
 {vec3 q=vP;float o=ns(vec3(q.x*.55,q.y*.55,q.z*.9))*1.6;float v=ns(vec3(q.x*.35+2.,q.y*.35,q.z*5.+o*2.2)),w=ns(vec3(q.x*1.1,q.y*1.1,q.z*17.+o*7.)),p=ns(vec3(q.x*3.,q.y*3.,q.z*70.));float k=smoothstep(.36,.66,v)*.75+smoothstep(.45,.75,w)*.35;diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.22,.18,.16),diffuseColor.rgb*vec3(3.1,2.6,2.2),clamp(k,0.,1.))*(.8+.4*p);roughnessFactor+=.05*(1.-k);}
#elif FINI==3
 diffuseColor.rgb*=.90+.10*ns(vP*9.)+.07*(ns(vP*60.)-.5);
#elif FINI==4
 {float a=ns(vP*26.),b=ns(vP*26.+vec3(.12,0,0)),c=ns(vP*26.+vec3(0,.12,0));gB=vec2(a-b,a-c)*.9;}
#elif FINI==5
 roughnessFactor*=.85+.4*ns(vec3(vP.x*4.,vP.y*4.,vP.z*30.));
#endif`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 normal=normalize(normal+vec3(gB,0.));`).replace('#include <aomap_fragment>',`float oc=clamp(vAo,0.,1.);reflectedLight.indirectDiffuse*=oc;reflectedLight.indirectSpecular*=mix(oc*oc,1.,.10);reflectedLight.directDiffuse*=mix(.45,1.,oc);reflectedLight.directSpecular*=mix(.30,1.,oc);`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 float ndv=abs(dot(normalize(vViewPosition),normal));
#if FINI==2
 float fz=pow(1.-ndv,2.2);diffuseColor.rgb*=.7+.6*ns(vP*22.);totalEmissiveRadiance+=vec3(.16,.012,.018)*fz*.35*vAo+vec3(1.,.42,.13)*uLum*vAo*(.25+.75*fz);
#else
 totalEmissiveRadiance+=vec3(1.,.62,.26)*uLum*(.12+pow(1.-ndv,2.5));
#endif`).replace('#include <opaque_fragment>',`outgoingLight*=uVoile;
#include <opaque_fragment>`);
 };m.defines={...m.defines,FINI:f};m.customProgramCacheKey=()=>'ti'+f;return m}
export function verre(){const m=new T.MeshStandardMaterial({color:0x050505,roughness:.02,metalness:0,transparent:true,depthWrite:false,envMapIntensity:1.9,side:T.DoubleSide});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float fv=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6);diffuseColor.a=clamp(.035+.5*fv+.55*max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b)),0.,.92);
#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'tiv';return m}
