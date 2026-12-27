import { T, RoundedBoxGeometry, Delaunay } from './vendor.js';

export const V = (x, y, z) => new T.Vector3(x, y, z);
export const borne = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const mix = (a, b, t) => a + (b - a) * t;
export const E = {
  lin: t => t, io: t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, out: t => 1 - (1 - t) ** 3, out5: t => 1 - (1 - t) ** 5, in: t => t * t * t,
  expo: t => t >= 1 ? 1 : 1 - 2 ** (-10 * t), rebond: t => { const c = 1.4; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; }, ios: t => t * t * (3 - 2 * t),
};
export const OR = [.93, .66, .28], IVOIRE = [.95, .88, .74], EMER = [.0, .62, .33], RUBIS = [.95, .012, .035], NUIT = [.035, .032, .028];
let graine = 7; export const hasard = () => { graine = (graine * 16807) % 2147483647; return graine / 2147483647; };

/* ---------- tous les objets de la scène sont faits des mêmes « joyaux » : bougies, mèches, niveaux, traits ---------- */
const MAX = 1300, PAS = 15; // p3 h3 q4 c3 glow1 metal1
class Joyaux {
  constructor(M) {
    const g0 = new RoundedBoxGeometry(1, 1, 1, 1, .1), g = new T.InstancedBufferGeometry(); g.index = g0.index; const P = g0.attributes.position, S = new Float32Array(P.count * 3);
    for (let i = 0; i < P.count * 3; i++) S[i] = Math.sign(P.array[i]); g.setAttribute('position', new T.BufferAttribute(S, 3)); g.setAttribute('normal', g0.attributes.normal);
    this.n = MAX; this.a = new Float32Array(MAX * PAS); this.A = new Float32Array(MAX * PAS); this.B = new Float32Array(MAX * PAS); this.t0 = new Float32Array(MAX).fill(-9); this.du = new Float32Array(MAX).fill(.01); this.arc = new Float32Array(MAX * 3); this.ez = new Array(MAX).fill(E.io); this.vif = new Uint8Array(MAX);
    const ib = new T.InstancedInterleavedBuffer(this.a, PAS, 1); ib.setUsage(T.DynamicDrawUsage); this.ib = ib;
    [['iP', 3, 0], ['iH', 3, 3], ['iQ', 4, 6], ['iC', 3, 10], ['iG', 2, 13]].forEach(([n, k, o]) => g.setAttribute(n, new T.InterleavedBufferAttribute(ib, k, o))); g.instanceCount = 0; this.g = g;
    for (let i = 0; i < MAX; i++) { this.a[i * PAS + 9] = this.A[i * PAS + 9] = this.B[i * PAS + 9] = 1; }
    const mk = miroir => {
      const m = new T.MeshPhysicalMaterial({ color: 0xffffff, metalness: .1, roughness: .2, clearcoat: miroir ? 0 : 1, clearcoatRoughness: .05, envMapIntensity: miroir ? .5 : 1.15, side: miroir ? T.BackSide : T.FrontSide });
      m.onBeforeCompile = s => {
        s.uniforms.uT = M.uT; s.uniforms.uFige = M.uFige;
        s.vertexShader = `#define MIR ${miroir ? '-1.' : '1.'}
attribute vec3 iP,iH;attribute vec4 iQ;attribute vec3 iC;attribute vec2 iG;varying vec3 vC;varying vec2 vG;varying vec3 vL;varying float vY;varying vec3 vP,vE,vNl,vHh;
vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}\n` + s.vertexShader
          .replace('#include <beginnormal_vertex>', `vec3 objectNormal=qr(iQ,normal);${miroir ? 'objectNormal.y=-objectNormal.y;' : ''}`)
          .replace('#include <begin_vertex>', `float mh=min(iH.x,min(iH.y,iH.z));float rr=min(mh*.55,.055);vec3 lo=position*(iH-rr)+normal*rr;vP=lo;vNl=normal;vHh=max(iH,vec3(.0005));vE=qr(vec4(-iQ.xyz,iQ.w),cameraPosition*vec3(1.,MIR,1.)-iP);vL=lo/max(iH,vec3(.001));vec3 transformed=qr(iQ,lo)+iP;vY=transformed.y;${miroir ? 'transformed.y=-transformed.y;' : ''}vC=iC;vG=iG;`);
        s.fragmentShader = `varying vec3 vC;varying vec2 vG;varying vec3 vL;varying float vY;varying vec3 vP,vE,vNl,vHh;uniform float uT,uFige;\n` + s.fragmentShader
          .replace('#include <color_fragment>', `float vr=1.-step(.3,vG.y);diffuseColor.rgb=vC*mix(1.,.10,vr);`)
          .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.16,.26,vG.y);')
          .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vG.y;')
          .replace('#include <emissivemap_fragment>', `float nv=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));float coeur=pow(1.-min(1.,abs(vL.y)),.8);
vec3 em=vC*(vG.x*(.10+.62*coeur*coeur+1.25*pow(nv,3.)));
if(vr>.5){vec3 nl=normalize(vNl),ro=vP,rd=refract(normalize(vP-vE),nl,.72);rd+=vec3(1e-4);vec3 tt=(sign(rd)*vHh-ro)/rd;float t=min(tt.x,min(tt.y,tt.z));vec3 p1=ro+rd*t,ar=vHh-abs(p1);float w=min(vHh.x,vHh.z);
float md=ar.x+ar.y+ar.z-min(ar.x,min(ar.y,ar.z))-max(ar.x,max(ar.y,ar.z));float bord=exp(-md/(w*.10+.002));vec2 e=rd.xz;float tc=clamp(-dot(ro.xz,e)/max(dot(e,e),1e-4),0.,t);vec3 pc=ro+rd*tc;float dm=length(pc.xz)/w;float fil=exp(-dm*dm*7.)*(1.-smoothstep(.80,1.,abs(pc.y)/vHh.y));float hal=exp(-dm*dm*1.3);
vec3 r2=reflect(rd,normalize(p1/vHh*step(vec3(max(abs(p1.x/vHh.x),max(abs(p1.y/vHh.y),abs(p1.z/vHh.z)))-.002),abs(p1/vHh))));float ref=smoothstep(.55,.95,r2.x*.6+r2.y*.7)+.6*smoothstep(.7,1.,-r2.x*.8+r2.y*.3);
float prof=exp(-t/(w*2.4+.05));em=vC*(.07+.30*prof+.42*hal*vG.x+.62*bord+.30*ref)+(vC*1.05+vec3(.13,.09,.03))*fil*vG.x*1.25+vC*vG.x*.7*pow(nv,3.);if(vG.x<.2)em*=.35;}
totalEmissiveRadiance+=em${miroir ? '*.55' : ''};`)
          .replace('#include <opaque_fragment>', `#include <opaque_fragment>\ngl_FragColor.rgb=min(gl_FragColor.rgb,vec3(2.6+1.6*vG.x));${miroir ? 'gl_FragColor.rgb*=.62*exp(-vY*.16);' : ''}float gr=dot(gl_FragColor.rgb,vec3(.3,.55,.15));gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(gr)*vec3(1.05,.97,.84),uFige*(1.-step(1.6,vG.x)));`);
      }; m.customProgramCacheKey = () => 'joyau' + miroir; return m;
    };
    this.m = new T.Mesh(g, mk(false)); this.r = new T.Mesh(g, mk(true)); [this.m, this.r].forEach(x => { x.frustumCulled = false; M.sc.add(x); }); this.r.renderOrder = -5; this.top = 0;
  }
  /* o : {p:[x,y,z], h:[demi-tailles], q:[quaternion]|az, c:couleur, g:lueur, m:métal} */
  va(i, o, t, dur = 0, delai = 0, ez = E.io, arc) {
    const j = i * PAS, a = this.a, A = this.A, B = this.B; for (let k = 0; k < PAS; k++) A[j + k] = B[j + k] = a[j + k];
    if (o.p) { B[j] = o.p[0]; B[j + 1] = o.p[1]; B[j + 2] = o.p[2]; } if (o.h) { B[j + 3] = o.h[0]; B[j + 4] = o.h[1]; B[j + 5] = o.h[2]; }
    if (o.az !== undefined) { B[j + 6] = B[j + 7] = 0; B[j + 8] = Math.sin(o.az / 2); B[j + 9] = Math.cos(o.az / 2); } if (o.q) for (let k = 0; k < 4; k++) B[j + 6 + k] = o.q[k];
    if (o.c) { B[j + 10] = o.c[0]; B[j + 11] = o.c[1]; B[j + 12] = o.c[2]; } if (o.g !== undefined) B[j + 13] = o.g; if (o.m !== undefined) B[j + 14] = o.m;
    this.t0[i] = t + delai; this.du[i] = Math.max(dur, .001); this.ez[i] = ez; this.vif[i] = 1; const r = i * 3; this.arc[r] = arc ? arc[0] : 0; this.arc[r + 1] = arc ? arc[1] : 0; this.arc[r + 2] = arc ? arc[2] : 0;
    if (i >= this.top) this.top = i + 1;
  }
  pose(i, o) { this.va(i, o, -99, 0); const j = i * PAS; for (let k = 0; k < PAS; k++) this.a[j + k] = this.A[j + k] = this.B[j + k]; this.vif[i] = 0; }
  cache(i, t, dur = .3, delai = 0) { this.va(i, { h: [0, 0, 0] }, t, dur, delai, E.in); }
  maj(t) {
    const a = this.a, A = this.A, B = this.B;
    for (let i = 0; i < this.top; i++) if (this.vif[i]) {
      let u = (t - this.t0[i]) / this.du[i]; if (u <= 0) continue; const j = i * PAS;
      if (u >= 1) { for (let k = 0; k < PAS; k++) a[j + k] = B[j + k]; this.vif[i] = 0; continue; }
      const e = this.ez[i](u), s = Math.sin(Math.PI * borne(e)), r = i * 3; for (let k = 0; k < PAS; k++) a[j + k] = A[j + k] + (B[j + k] - A[j + k]) * e; for (let k = 0; k < 3; k++) { a[j + k] += this.arc[r + k] * s; if (a[j + 3 + k] < 0) a[j + 3 + k] = 0; }
      const n = Math.hypot(a[j + 6], a[j + 7], a[j + 8], a[j + 9]) || 1; for (let k = 6; k < 10; k++) a[j + k] /= n;
    }
    this.g.instanceCount = this.top; this.ib.needsUpdate = true;
  }
}

/* ---------- le mur : dalles d'obsidienne, fissures d'or, puis l'éclatement ---------- */
class Mur {
  constructor(M) {
    this.M = M; this.u = { uB: { value: -1 }, uDy: { value: 0 }, uFis: { value: .0 }, uImp: { value: V(0, 0, 0) }, uTex: { value: null }, uCad: { value: new T.Vector4(0, 0, 1, 1) }, uGr: { value: 1 }, uOp: { value: 1 }, uT: M.uT, uTon: { value: new T.Color(1, .66, .25) }, uSens: { value: 1 } };
    const mk = miroir => {
      const m = new T.MeshStandardMaterial({ color: 0x100d09, metalness: .85, roughness: .34, envMapIntensity: miroir ? .3 : .75, side: miroir ? T.BackSide : T.FrontSide });
      m.onBeforeCompile = s => {
        Object.assign(s.uniforms, this.u);
        s.vertexShader = `attribute vec3 aC;attribute vec4 aR;attribute float aE;varying float vE,vAv;varying vec2 vM;varying float vTb;uniform float uB,uDy,uSens;uniform vec3 uImp;
vec3 rot(vec3 v,vec3 k,float a){float c=cos(a),s=sin(a);return v*c+cross(k,v)*s+k*dot(k,v)*(1.-c);}\n` + s.vertexShader
          .replace('#include <beginnormal_vertex>', `vec3 dI=aC-uImp;float di=length(dI.xy);float tb=max(0.,uB-di*.035-aR.w*.05);vec3 ax=normalize(aR.xyz-.5+vec3(.01));
float tf=tb;float vy=5.5*aR.y+2.;float hs=aC.y;float tsol=(vy+sqrt(vy*vy+2.*19.*max(hs,0.)))/19.;tf=min(tb,tsol);float an=tf*(5.+9.*aR.w);vec3 objectNormal=rot(normal,ax,an);${miroir ? 'objectNormal.y=-objectNormal.y;' : ''}`)
          .replace('#include <begin_vertex>', `vec3 lo=rot(position-aC,ax,an);vec3 vit=vec3((dI.x*.55+(aR.x-.5)*5.+1.5*uSens),vy,5.+aR.z*13.-di*.25);
vec3 transformed=aC+lo+vec3(vit.x*tf,vy*tf-9.5*tf*tf,vit.z*tf);if(tb>=tsol)transformed.y=max(transformed.y*.25+.02,.02);transformed.y+=uDy;
${miroir ? 'transformed.y=-transformed.y;' : ''}vE=aE;vAv=step(.5,normal.z);vM=position.xy;vTb=tb;`);
        s.fragmentShader = `varying float vE,vAv;varying vec2 vM;varying float vTb;uniform float uFis,uT,uGr,uOp,uB;uniform sampler2D uTex;uniform vec4 uCad;uniform vec3 uTon;\n` + s.fragmentShader
          .replace('#include <normal_fragment_maps>', `if(vAv>.5){vec2 g=vM-vec2(uCad.x+uCad.z*.5,uCad.y+uCad.w*.55);float rg=length(g);float an=atan(g.y,g.x);float s1=sin(rg*26.+sin(an*36.)*1.1);normal=normalize(normal+.10*uGr*vec3(cos(an),sin(an),0.)*s1*smoothstep(60.,14.,length(vViewPosition)));}`)
          .replace('#include <emissivemap_fragment>', `vec2 uv=(vM-uCad.xy)/uCad.zw;float tx=vAv>.5?texture2D(uTex,uv).r:0.;float ed=1.-smoothstep(0.,.032+.05*uFis,vE);
float vei=smoothstep(.42,.72,.5+.5*sin(vM.x*.9+sin(vM.y*.7)*1.8)*cos(vM.y*.55+sin(vM.x*.45)*1.4));float pul=.75+.25*sin(uT*2.2+vM.y*.6+vM.x*.4);float bas=exp(-abs(vM.y-uCad.y)*.22);
totalEmissiveRadiance+=uTon*(ed*(.012+mix(vei,1.,smoothstep(.55,1.15,uFis))*(.09+1.7*uFis*pul*(.30+bas)))*vAv*(1.-.75*step(.001,vTb))+tx*(.6+.7*uFis)*uGr)+uTon*(1.-vAv)*(.02+min(uFis,1.)*.035);`)
          .replace('#include <opaque_fragment>', `#include <opaque_fragment>\n${miroir ? 'gl_FragColor.rgb*=.5;' : ''}gl_FragColor.rgb*=uOp;`);
      }; m.customProgramCacheKey = () => 'mur' + miroir; return m;
    };
    this.g = new T.BufferGeometry(); this.m = new T.Mesh(this.g, mk(false)); this.r = new T.Mesh(this.g, mk(true)); [this.m, this.r].forEach(x => { x.frustumCulled = false; x.visible = false; M.sc.add(x); }); this.r.renderOrder = -5;
  }
  gravure(txt, l, h) {
    const c = document.createElement('canvas'); const k = 1024; c.width = k; c.height = Math.round(k * h / l); if (c.height > 2048) c.height = 2048; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#fff'; x.strokeStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const R = Math.min(c.width, c.height) * .36, cx = c.width / 2, cy = c.height * .45; x.lineWidth = 2; x.globalAlpha = .55; for (const r of [R, R * .965]) { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); } for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, q = i % 5 ? .93 : .86; x.beginPath(); x.moveTo(cx + Math.cos(a) * R * .965, cy + Math.sin(a) * R * .965); x.lineTo(cx + Math.cos(a) * R * q, cy + Math.sin(a) * R * q); x.lineWidth = i % 5 ? 1.5 : 4; x.stroke(); }
    x.globalAlpha = 1; x.font = `italic 500 ${R * .52}px "Bodoni Moda Variable"`; x.fillText(txt, cx, cy + R * .02); if (this.u.uTex.value) this.u.uTex.value.dispose(); const t = new T.CanvasTexture(c); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4; this.u.uTex.value = t;
  }
  batir(x0, x1, y1, z, ep = .8, dens = 1, txt = 'La suite') {
    const l = x1 - x0, n = Math.round(borne(l * y1 * 1.15 * dens, 50, 260)), pts = []; graine = 11 + Math.round(l * 10); for (let i = 0; i < n; i++) pts.push([x0 + hasard() * l, hasard() * y1]);
    for (let r = 0; r < 1; r++) { const v = Delaunay.from(pts).voronoi([x0, 0, x1, y1]); for (let i = 0; i < n; i++) { const p = v.cellPolygon(i); if (!p) continue; let a = 0, b = 0; p.slice(1).forEach(q => { a += q[0]; b += q[1]; }); pts[i] = [mix(pts[i][0], a / (p.length - 1), .45), mix(pts[i][1], b / (p.length - 1), .45)]; } }
    const v = Delaunay.from(pts).voronoi([x0, 0, x1, y1]), P = [], N = [], C = [], R = [], ED = []; const pousse = (p, no, c, r, e) => { P.push(...p); N.push(...no); C.push(...c); R.push(...r); ED.push(e); };
    for (let i = 0; i < n; i++) {
      const po = v.cellPolygon(i); if (!po) continue; const q = po.slice(0, -1), [cx, cy] = pts[i], c = [cx, cy, z], r = [hasard(), hasard(), hasard(), hasard()], zf = z + ep / 2 + (hasard() - .5) * .10, zb = z - ep / 2; let ap = 9; q.forEach((p, k) => { const s = q[(k + 1) % q.length], dx = s[0] - p[0], dy = s[1] - p[1], L = Math.hypot(dx, dy) || 1; ap = Math.min(ap, Math.abs((cx - p[0]) * dy - (cy - p[1]) * dx) / L); });
      const nx = (hasard() - .5) * .09, ny = (hasard() - .5) * .09, nn = [nx, ny, 1];
      q.forEach((p, k) => {
        const s = q[(k + 1) % q.length], dx = s[0] - p[0], dy = s[1] - p[1], L = Math.hypot(dx, dy) || 1, d = Math.abs((cx - p[0]) * dy - (cy - p[1]) * dx) / L, ccw = (p[0] - cx) * (s[1] - cy) - (p[1] - cy) * (s[0] - cx) > 0, a = ccw ? p : s, b = ccw ? s : p;
        pousse([cx, cy, zf], nn, c, r, d); pousse([a[0], a[1], zf], nn, c, r, 0); pousse([b[0], b[1], zf], nn, c, r, 0);
        const o = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L, 0]; [[a, zf], [a, zb], [b, zf], [b, zf], [a, zb], [b, zb]].forEach(([m, zz]) => pousse([m[0], m[1], zz], o, c, r, 1));
        [[cx, cy], b, a].forEach(m => pousse([m[0], m[1], zb], [0, 0, -1], c, r, 1));
      });
    }
    const g = this.g; Object.keys(g.attributes).forEach(k => g.deleteAttribute(k)); g.dispose(); const at = (a, k) => new T.BufferAttribute(new Float32Array(a), k); g.setAttribute('position', at(P, 3)); g.setAttribute('normal', at(N, 3)); g.setAttribute('aC', at(C, 3)); g.setAttribute('aR', at(R, 4)); g.setAttribute('aE', at(ED, 1)); g.setDrawRange(0, Infinity);
    this.u.uCad.value.set(x0, 0, l, y1); this.u.uImp.value.set((x0 + x1) / 2, y1 * .5, z); this.u.uB.value = -1; this.u.uFis.value = .12; this.u.uDy.value = 0; this.u.uOp.value = 1; this.gravure(txt, l, y1); this.x0 = x0; this.x1 = x1; this.y1 = y1; this.z = z; this.voir(true);
  }
  voir(b) { this.m.visible = this.r.visible = b; }
  briser(ix, iy) { this.u.uImp.value.set(ix, iy, this.z); this.u.uB.value = 0; this.tb = this.M.t; }
}

/* ---------- le monde ---------- */
export class Monde {
  constructor(cv, opt = {}) {
    this.opt = opt; this.t = 0; this.uT = { value: 0 }; this.uFige = { value: 0 }; this.taches = []; this.haut = 0; this.secousse = 0; this.ptr = [0, 0]; this.pt = [0, 0]; this.vitesse = 1;
    const r = this.r = new T.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance', alpha: false }); r.setClearColor(0x050403); r.autoClear = false; r.toneMapping = T.NoToneMapping;
    this.sc = new T.Scene(); this.sc.fog = new T.FogExp2(0x060403, .012); this.cam = new T.PerspectiveCamera(32, 1, .1, 400); this.cible = V(0, 4, 0); this.roulis = 0;
    this.k = { p: V(0, 5, 30), c: V(0, 4, 0), f: 32, r: 0 }; this.env(); this.lum(); this.fond(); this.J = new Joyaux(this); this.mur = new Mur(this); this.anneaux(); this.zones(); this.post(); this.dpr = opt.dpr || Math.min(devicePixelRatio || 1, 2); this.tailler(); this.moy = 0;
  }
  env() {
    const s = new T.Scene(), b = (x, y, z, w, h, c, i, ry = 0, rx = 0) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(...c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); s.add(m); };
    const d = new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ color: 0x0b0806, side: T.BackSide })); s.add(d);
    b(-7, 4, 2, 1.6, 12, [1, .74, .4], 13, Math.PI / 2); b(8, 3, 3, .8, 12, [1, .9, .74], 10, -Math.PI / 2); b(0, 9, 0, 9, 1.4, [1, .84, .58], 9, 0, Math.PI / 2); b(3, 1.5, 9, 1, 6, [1, .82, .55], 5); b(-4, 6, 9, .5, 7, [1, .95, .86], 8); b(0, -4, -9, 16, .4, [1, .55, .2], 4); b(5, 2, -9, 1, 9, [.9, .7, .45], 5);
    const p = new T.PMREMGenerator(this.r); this.sc.environment = p.fromScene(s, .02).texture;
  }
  lum() { const a = new T.DirectionalLight(0xffe2b4, 1.6); a.position.set(-6, 12, 10); const b = new T.DirectionalLight(0xffb45a, .7); b.position.set(9, 5, -6); this.sc.add(a, b); this.contre = b; }
  fond() {
    const u = this.uf = { uT: this.uT, uO: { value: V(0, 0, 0) }, uL: { value: 1 }, uOnde: { value: new T.Vector4(0, 0, -9, 0) }, uTeinte: { value: new T.Color(1, .66, .26) }, uFaisc: { value: 1 }, uFin: { value: 0 } };
    this.sol = new T.Mesh(new T.PlaneGeometry(500, 500), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: 'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: `varying vec3 w;uniform float uT,uL;uniform vec3 uO,uTeinte;uniform vec4 uOnde;
float l(float x,float e){float f=abs(fract(x-.5)-.5);float d=fwidth(x);return (1.-smoothstep(0.,d*1.4+e,f))*smoothstep(.55,.1,d);}
void main(){vec2 g=w.xz-uO.xz;float r=length(g),a=atan(g.y,g.x);float an=l(r*.5,.004)*.5+l(r*.1,.002);float ra=l(a*60./6.2832,.003)*smoothstep(4.,9.,r)*step(.5,fract(r*.1));float f=exp(-r*.055);
vec3 c=uTeinte*(an*.085+ra*.05)*f*uL;float t=uOnde.z;if(t>0.){float R=t*26.;float o=exp(-pow((r-R)/(1.1+t*2.),2.))*exp(-t*1.6);c+=uTeinte*o*uOnde.w*(.35+an*1.4+ra);}
float d=distance(w,cameraPosition);float fo=1.-exp(-pow(d*.0125,2.));gl_FragColor=vec4(mix(c+vec3(.0045,.0036,.0028),vec3(.0105,.0074,.0040),fo),mix(.80,1.,fo));}` }));
    this.sol.rotation.x = -Math.PI / 2; this.sol.renderOrder = -4; this.sc.add(this.sol);
    this.ciel = new T.Mesh(new T.SphereGeometry(180, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: u, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 d;uniform float uT,uFaisc,uFin;uniform vec3 uTeinte;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 v=normalize(d);float a=atan(v.x,-v.z);float bas=exp(-abs(v.y)*7.);vec3 c=vec3(.0030,.0023,.0017)+uTeinte*bas*.0085*(1.+uFin*3.);float s=n(vec2(a*3.+uT*.02,v.y*2.-uT*.03))*n(vec2(a*7.-uT*.03,v.y*5.));c+=uTeinte*s*.016*smoothstep(.75,.05,v.y)*smoothstep(-.02,.12,v.y)*uFaisc;
float b=0.;for(int i=0;i<4;i++){float k=float(i);float x=(k-1.5)*.42+.06*sin(uT*.11+k*2.1);float o=a-x-v.y*(.25*sin(k*3.1+uT*.07));b+=exp(-pow(o/(.018+.05*v.y),2.))*smoothstep(.9,.0,v.y)*smoothstep(-.02,.05,v.y);}c+=uTeinte*b*.015*smoothstep(.0,.16,v.y)*uFaisc;gl_FragColor=vec4(c,1.);}` })); this.ciel.renderOrder = -10; this.ciel.frustumCulled = false; this.sc.add(this.ciel);
    const n = this.opt.petit ? 700 : 1700, g = new T.BufferGeometry(), P = new Float32Array(n * 3), R = new Float32Array(n * 4); for (let i = 0; i < n; i++) { P[i * 3] = (hasard() - .5) * 46; P[i * 3 + 1] = hasard() * 17; P[i * 3 + 2] = (hasard() - .5) * 46; for (let k = 0; k < 4; k++) R[i * 4 + k] = hasard(); }
    g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('aR', new T.BufferAttribute(R, 4)); this.upo = { uT: this.uT, uC: { value: V(0, 0, 0) }, uH: { value: 800 }, uFl: { value: 1 }, uTr: { value: 0 }, uB: { value: -1 }, uBo: { value: V(0, 0, 0) } };
    this.pou = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: this.upo, vertexShader: `attribute vec4 aR;uniform float uT,uH,uTr,uB;uniform vec3 uC,uBo;varying float a;varying float vc;void main(){vec3 p=position;p.x+=sin(uT*.13*(.5+aR.x)+aR.y*6.3)*1.6;p.y+=sin(uT*.1+aR.z*6.3)*.8+uT*.12*aR.x;p.z+=cos(uT*.11+aR.x*6.3)*1.6;p=mod(p-uC+vec3(23.,0.,23.),vec3(46.,17.,46.))-vec3(23.,0.,23.)+vec3(uC.x,0.,uC.z);
if(uB>=0.&&aR.w<.55){float t=uB*(.6+aR.x);vec3 dir=normalize(vec3(aR.x-.5,aR.y*.9,aR.z*1.1-.1));vec3 q=uBo+dir*(1.-exp(-t*2.4))*(5.+aR.y*13.)+vec3(0.,-.9*t*t,0.);p=mix(q,p,smoothstep(1.6,3.6,uB));}
vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float s=(.018+.05*aR.w*aR.w)*uH/max(-m.z,.4);gl_PointSize=min(s*(1.+smoothstep(6.,1.,-m.z)*2.5),44.);a=(.15+.85*aR.y)*(.5+.5*sin(uT*(.6+aR.z*2.)+aR.x*20.))*smoothstep(.5,3.,-m.z)*(1.-.75*smoothstep(6.,1.,-m.z))*smoothstep(40.,16.,-m.z);if(uB>=0.&&aR.w<.55)a=mix(1.4,a,smoothstep(.8,3.2,uB));vc=aR.z;}`, fragmentShader: `uniform float uFl;varying float a,vc;void main(){float d=length(gl_PointCoord-.5)*2.;float k=smoothstep(1.,.0,d);gl_FragColor=vec4(mix(vec3(1.,.62,.24),vec3(1.,.9,.72),vc)*k*k*a*uFl*.9,1.);}` })); this.pou.frustumCulled = false; this.sc.add(this.pou);
  }
  halo(x, y, l, h, z = -.6) { if (!this.ha) { this.ha = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { k: { value: 0 }, c: { value: new T.Color(1, .66, .28) }, uT: this.uT }, vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 v;uniform float k,uT;uniform vec3 c;void main(){float r=length(v),a=atan(v.y,v.x);float ray=.55+.45*sin(a*9.+uT*1.3)*sin(a*17.-uT*.9);float g=exp(-r*r*7.)*2.2+exp(-r*3.2)*ray*1.1;gl_FragColor=vec4(c*g*k*smoothstep(1.,.55,r),1.);}` })); this.ha.renderOrder = 4; this.sc.add(this.ha); } this.ha.position.set(x, y, z); this.ha.scale.set(l, h, 1); this.ha.visible = true; return this.ha.material.uniforms; }
  anneaux() { this.an = []; for (let i = 0; i < 7; i++) { const m = new T.Mesh(new T.TorusGeometry(1, .035, 8, 64), new T.MeshBasicMaterial({ color: new T.Color(3, 2.0, .85), transparent: true, opacity: 0, fog: false, depthTest: false })); m.visible = false; m.renderOrder = 8; this.sc.add(m); this.an.push(m); } }
  zones() { this.zo = []; for (let i = 0; i < 3; i++) { const u = { uO: { value: 0 }, uC: { value: new T.Color(1, .7, .3) }, uD: { value: new T.Vector2(1, 1) }, uK: { value: 0 } }; const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: u, side: T.DoubleSide, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 v;uniform float uO,uK;uniform vec3 uC;uniform vec2 uD;void main(){if(v.x>uK)discard;vec2 e=min(v,1.-v)*uD;float b=1.-smoothstep(.0,.05,min(e.x,e.y));float h=.5+.5*sin((v.x*uD.x+v.y*uD.y)*16.);gl_FragColor=vec4(uC*(.055+.03*h+b*1.1)*uO,1.);}` })); m.visible = false; m.renderOrder = 6; this.sc.add(m); this.zo.push(m); } }
  /* ---------- image finale : halo, traînées, grain, flou de vitesse ---------- */
  post() {
    const v = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', q = this.quad = new T.Mesh(new T.PlaneGeometry(2, 2)); q.frustumCulled = false; this.sq = new T.Scene(); this.sq.add(q); this.cq = new T.Camera(); const mk = (f, u) => new T.ShaderMaterial({ vertexShader: v, fragmentShader: 'varying vec2 v;\n' + f, uniforms: u, depthTest: false, depthWrite: false });
    this.mb = mk(`uniform sampler2D t;uniform vec2 p;uniform float s;vec3 g(vec2 o){vec3 c=texture2D(t,v+o*p).rgb;return s>0.?min(c,vec3(9.))*smoothstep(s,s+.9,max(c.r,max(c.g,c.b))):c;}void main(){vec3 c=g(vec2(0))*.25+(g(vec2(-1,-1))+g(vec2(1,-1))+g(vec2(-1,1))+g(vec2(1,1)))*.125+(g(vec2(-2,0))+g(vec2(2,0))+g(vec2(0,-2))+g(vec2(0,2)))*.0625;gl_FragColor=vec4(c,1.);}`, { t: { value: null }, p: { value: new T.Vector2() }, s: { value: 0 } });
    this.mh = mk(`uniform sampler2D t,b;uniform vec2 p;uniform float k;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){float w=(x==0?2.:1.)*(y==0?2.:1.);c+=texture2D(t,v+vec2(x,y)*p).rgb*w;}gl_FragColor=vec4(texture2D(b,v).rgb+c/16.*k,1.);}`, { t: { value: null }, b: { value: null }, p: { value: new T.Vector2() }, k: { value: .85 } });
    this.mf = mk(`uniform sampler2D t,b,s;uniform float uT,halo,expo,vig,grain,vit,flash,noir,ab,asp,sat;uniform vec3 fc;uniform vec2 px,cf;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 c=v-.5;float r2=dot(c,c);vec3 o=vec3(0.);if(vit>.002){float j=h(gl_FragCoord.xy+uT)*.12;for(int i=0;i<13;i++){float k=(float(i)/12.+j*.6)*vit;o+=texture2D(t,.5+c*(1.-k*.32)).rgb;}o/=13.;}
else{float a=ab*r2;o=vec3(texture2D(t,v+c*a).r,texture2D(t,v).g,texture2D(t,v-c*a).b);}
vec3 bl=texture2D(b,v).rgb;vec3 st=vec3(0.);for(int i=-6;i<=6;i++){float x=float(i);st+=texture2D(s,v+vec2(x*px.x*2.2,0.)).rgb*exp(-x*x*.055);}
o+=bl*halo+st*vec3(1.,.74,.42)*.028*halo;o*=expo;float g=dot(o,vec3(.3,.55,.15));o=mix(vec3(g),o,sat);o+=fc*flash*(.16+1.5*exp(-dot((v-cf)*vec2(1.7,1.),(v-cf)*vec2(1.7,1.))*7.));o*=1.-vig*smoothstep(.12,.62,r2*vec2(1.).x);o=aces(o);o=pow(o,vec3(1./2.2));o=mix(o,o*o*(3.-2.*o),.22);
o+=(h(gl_FragCoord.xy+fract(uT)*91.)-.5)*grain;o*=1.-noir;gl_FragColor=vec4(o,1.);}`, { t: { value: null }, b: { value: null }, s: { value: null }, uT: this.uT, halo: { value: .72 }, expo: { value: 1.12 }, vig: { value: .8 }, grain: { value: .035 }, vit: { value: 0 }, flash: { value: 0 }, fc: { value: new T.Color(1, .72, .35) }, noir: { value: 0 }, ab: { value: .006 }, asp: { value: 1 }, sat: { value: 1.04 }, cf: { value: new T.Vector2(.5, .5) }, px: { value: new T.Vector2() } });
    this.f = this.mf.uniforms;
  }
  tailler() {
    const w = innerWidth, h = innerHeight; this.w = w; this.h = h; this.r.setPixelRatio(1); const W = Math.max(2, Math.round(w * this.dpr)), H = Math.max(2, Math.round(h * this.dpr)); this.r.setSize(W, H, false); [this.rt, ...(this.bl || []), ...(this.bh || [])].forEach(x => x && x.dispose());
    const o = { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false }; this.rt = new T.WebGLRenderTarget(W, H, { ...o, depthBuffer: true, samples: this.opt.ech ?? 4 }); this.bl = []; this.bh = []; let a = W >> 1, b = H >> 1; for (let i = 0; i < 6 && a > 6 && b > 6; i++) { this.bl.push(new T.WebGLRenderTarget(a, b, o)); this.bh.push(new T.WebGLRenderTarget(a, b, o)); a >>= 1; b >>= 1; }
    this.cam.aspect = w / h; this.upo.uH.value = H; this.portrait = w / h < 1.05; this.X = this.portrait ? borne(w / h * 11.4, 5, 11) : borne(this.w / this.h * 8.6, 10.5, 17); if (this.surTaille) this.surTaille(); this.cadrer();
  }
  /* part de l'écran occupée par le texte en bas : la scène est recentrée au-dessus */
  cadrer() { const W = this.rt.width, H = this.rt.height; this.cam.setViewOffset(W, H, 0, H * this.haut, W, H); this.cam.updateProjectionMatrix(); }
  /* distance pour voir une largeur l et une hauteur h, dans la zone libre */
  recul(l, h, libre = 1, f = this.k.f) { const t = Math.tan(f * Math.PI / 360); return Math.max(h / (2 * t * libre), l / (2 * t * this.w / this.h)); }
  camera(o, dur = 0, ez = E.io, arc) {
    this.camT = null; const k = this.k, A = { p: k.p.clone(), c: k.c.clone(), f: k.f, r: k.r, h: this.haut }, B = { p: o.p || A.p, c: o.c || A.c, f: o.f ?? A.f, r: o.r ?? 0, h: o.h ?? A.h };
    const ap = u => { const e = ez(u), s = Math.sin(Math.PI * borne(e)); k.p.lerpVectors(A.p, B.p, e); if (arc) k.p.addScaledVector(arc, s); k.c.lerpVectors(A.c, B.c, e); k.f = mix(A.f, B.f, e); k.r = mix(A.r, B.r, e); if (Math.abs(this.haut - mix(A.h, B.h, e)) > 1e-5 || true) this.haut = mix(A.h, B.h, e); };
    if (!dur) { ap(1); return Promise.resolve(); } return this.anime(dur, ap, E.lin, 'cam');
  }
  anime(dur, f, ez = E.io, nom, delai = 0) { if (nom) this.taches = this.taches.filter(x => { if (x.nom === nom) { x.ok(false); return false; } return true; }); return new Promise(ok => this.taches.push({ t0: this.t + delai, dur: Math.max(dur, .001), f, ez, ok, nom })); }
  att(s, nom) { return this.anime(s, () => { }, E.lin, nom); }
  coupe() { const l = this.taches; this.taches = []; l.forEach(x => x.ok(false)); }
  onde(x, z, f = 1, rouge) { this.uf.uO.value.set(x, 0, z); this.uf.uOnde.value.set(x, z, .001, f); this.to = this.t; (this.uf.uTeinte.value).setRGB(...(rouge ? [1, .16, .10] : [1, .66, .26])); this.anime(1.6, u => { if (rouge) this.uf.uTeinte.value.setRGB(1, mix(.16, .66, u), mix(.10, .26, u)); }, E.in, 'teinte'); }
  eclair(f = 1, dur = .7, c = [1, .72, .35], ou) { if (ou) { const e = this.ecran(ou); this.f.cf.value.set(e.x / this.w, 1 - e.y / this.h); } else this.f.cf.value.set(.5, .55); this.f.fc.value.setRGB(...c); this.anime(dur, u => { this.f.flash.value = f * (1 - u) ** 2.4; }, E.lin, 'flash'); }
  choc(f = 1) { this.secousse = Math.max(this.secousse, this.opt.calme ? f * .15 : f); }
  avance(dt) {
    dt *= this.vitesse; this.t += dt; const t = this.t; this.uT.value = t % 1000; for (const x of this.taches.slice()) { const u = (t - x.t0) / x.dur; if (u < 0) continue; x.f(x.ez(borne(u)), borne(u)); if (u >= 1) { this.taches = this.taches.filter(y => y !== x); x.ok(true); } }
    this.J.maj(t); if (this.mur.u.uB.value >= 0) this.mur.u.uB.value = t - this.mur.tb; if (this.upo.uB.value >= 0) { this.upo.uB.value = t - this.tpb; if (this.upo.uB.value > 4) this.upo.uB.value = -1; } if (this.to) { this.uf.uOnde.value.z = t - this.to; if (t - this.to > 3) { this.to = 0; this.uf.uOnde.value.z = -1; } }
    this.pt[0] += (this.ptr[0] - this.pt[0]) * Math.min(1, dt * 3); this.pt[1] += (this.ptr[1] - this.pt[1]) * Math.min(1, dt * 3); this.secousse *= Math.exp(-dt * 4.2); const k = this.k, c = this.cam, s = this.secousse * (this.sway === 0 ? .35 : 1), d = k.p.distanceTo(k.c); this.sw = (this.sw ?? 1) + ((this.sway ?? 1) - (this.sw ?? 1)) * Math.min(1, dt * 6); const am = d * .018 * this.sw;
    c.position.copy(k.p); const dr = V(0, 0, 0).subVectors(k.c, k.p).normalize(), dx = V(-dr.z, 0, dr.x); c.position.addScaledVector(dx, this.pt[0] * am + Math.sin(t * .31) * am * .35); c.position.y += -this.pt[1] * am * .6 + Math.sin(t * .23) * am * .18; if (s > .002) { c.position.x += Math.sin(t * 61) * s * .28; c.position.y += Math.sin(t * 53 + 1) * s * .24; } c.position.y = Math.max(.25, c.position.y);
    c.up.set(Math.sin(k.r), Math.cos(k.r), 0); c.lookAt(k.c); if (s > .002) c.rotateZ(Math.sin(t * 47) * s * .012); if (Math.abs(c.fov - k.f) > .001) c.fov = k.f; this.upo.uC.value.set(k.p.x + dr.x * 12, 0, k.p.z + dr.z * 12); this.ciel.position.copy(c.position); this.sol.position.set(k.p.x, 0, k.p.z); this.cadrer(); c.updateMatrixWorld(); this.an.forEach(a => { if (a.visible) a.quaternion.copy(c.quaternion); }); if (this.surImage) this.surImage(dt);
  }
  gerbe(x, y, z) { this.upo.uBo.value.set(x, y, z); this.upo.uB.value = 0; this.tpb = this.t; }
  passe(m, cible) { this.quad.material = m; this.r.setRenderTarget(cible); this.r.render(this.sq, this.cq); }
  rendre() {
    const r = this.r; r.setRenderTarget(this.rt); r.clear(); r.render(this.sc, this.cam); let s = this.rt; const b = this.mb.uniforms; this.bl.forEach((x, i) => { b.t.value = s.texture; b.p.value.set(1 / s.width, 1 / s.height); b.s.value = i ? 0 : .85; this.passe(this.mb, x); s = x; });
    const h = this.mh.uniforms; let up = this.bl[this.bl.length - 1]; for (let i = this.bl.length - 2; i >= 0; i--) { h.t.value = up.texture; h.b.value = this.bl[i].texture; h.p.value.set(1 / up.width, 1 / up.height); this.passe(this.mh, this.bh[i]); up = this.bh[i]; }
    const f = this.f; f.t.value = this.rt.texture; f.b.value = up.texture; f.s.value = this.bl[Math.min(3, this.bl.length - 1)].texture; f.px.value.set(1 / this.bl[Math.min(3, this.bl.length - 1)].width, 0); this.passe(this.mf, null);
  }
  ecran(p, o) { const v = p.clone ? p.clone() : V(...p); v.project(this.cam); o = o || {}; o.x = (v.x * .5 + .5) * this.w; o.y = (-v.y * .5 + .5) * this.h; o.v = v.z < 1; return o; }
}
