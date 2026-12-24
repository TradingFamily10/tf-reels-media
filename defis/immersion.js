/* Trading Family · Défis et livrables en immersion (moteur 3D, formes, son, scènes, déroulé). Nécessite three.js r149. */
/* Trading Family · Défis et livrables en immersion
   1/5 · Le moteur 3D, « la matière » : un essaim de blocs de métal qui se réassemble à chaque réponse. */
window.TFI = window.TFI || {};
(function (T) {
  'use strict';
  var THREE = window.THREE;
  var PI = Math.PI, TAU = PI * 2;
  var U = T.U = {
    borne: function (x, a, b) { return x < a ? a : x > b ? b : x; },
    mel: function (a, b, t) { return a + (b - a) * t; },
    doux: function (t) { t = U.borne(t, 0, 1); return t * t * (3 - 2 * t); },
    sortie: function (t) { return 1 - Math.pow(1 - U.borne(t, 0, 1), 4); },
    inout: function (t) { t = U.borne(t, 0, 1); return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2; },
    rebond: function (t) { t = U.borne(t, 0, 1); var c = 1.45; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
    amorti: function (a, b, k, dt) { return a + (b - a) * (1 - Math.exp(-k * dt)); },
    alea: function (g) { var s = (g >>> 0) || 1; return function () { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  };
  var C = T.C = { or: '#E2AE52', or2: '#FFE3A3', laiton: '#8E6726', iv: '#F3ECDC', v: '#1FBF9F', r: '#FF3B4E', n: '#2A2620', n2: '#4A4338', bleu: '#5B9BFF', glace: '#BFE8FF', eau: '#27C9CF', violet: '#9B7BFF', braise: '#FF7A2B' };

  var M = T.M = { pret: false, t: 0, dt: 0, N: 900, qualite: 1, fx: { flash: 0, ca: 0, calme: 0, secousse: 0, bloom: 1, noir: 1 } };
  var rendu, scene, cam, essaim, miroir, sol, ciel, poussiere, eclats, faisceaux;
  var LIN = {}, tmpC = new THREE.Color();
  function lin(c) { var k = LIN[c]; if (!k) { tmpC.set(c).convertSRGBToLinear(); k = LIN[c] = [tmpC.r, tmpC.g, tmpC.b]; } return k; }
  T.lin = lin;

  var BRUIT = 'float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}' +
    'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}' +
    'float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}';

  /* ---------- géométrie : bloc aux arêtes adoucies ---------- */
  function blocDoux() {
    var g = new THREE.BoxGeometry(1, 1, 1, 3, 3, 3), p = g.attributes.position, n = g.attributes.normal, b = 0.085, v = new THREE.Vector3(), c = new THREE.Vector3();
    for (var i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      ['x', 'y', 'z'].forEach(function (a) { if (Math.abs(v[a]) < 0.45) v[a] = Math.sign(v[a]) * (0.5 - b); });
      c.set(U.borne(v.x, -0.5 + b, 0.5 - b), U.borne(v.y, -0.5 + b, 0.5 - b), U.borne(v.z, -0.5 + b, 0.5 - b));
      var d = v.clone().sub(c); if (d.lengthSq() > 1e-8) { d.normalize(); v.copy(c).addScaledVector(d, b); n.setXYZ(i, d.x, d.y, d.z); }
      p.setXYZ(i, v.x, v.y, v.z);
    }
    return g;
  }

  /* ---------- lumière d'ambiance (reflets) ---------- */
  function environnement(chaud) {
    var pm = new THREE.PMREMGenerator(rendu), s = new THREE.Scene(), g = new THREE.BoxGeometry(1, 1, 1);
    s.background = new THREE.Color(0.012, 0.010, 0.009);
    function boite(x, y, z, w, h, l, r, v, b) { var m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(r, v, b), side: THREE.DoubleSide })); m.position.set(x, y, z); m.scale.set(w, h, l); m.lookAt(0, 0, 0); s.add(m); }
    boite(-4, 9, 1, 2.2, 10, 0.1, 11 * chaud[0], 9 * chaud[1], 6.5 * chaud[2]); boite(4, 9, 0, 1.2, 10, 0.1, 5, 4.2, 3.2);
    boite(-10, 2, 4, 2.4, 9, 0.1, 8 * chaud[0], 6.4 * chaud[1], 4.4 * chaud[2]); boite(10, 3, -2, 1.4, 11, 0.1, 9, 7.6, 5.6);
    boite(6, 0, 9, 8, 0.5, 0.1, 4, 3.4, 2.4); boite(-5, 4, -9, 9, 0.7, 0.1, 3.4, 4, 5.6); boite(2, 6, 10, 0.5, 9, 0.1, 5, 4.2, 3);
    boite(0, -9, 0, 14, 14, 0.1, 0.10, 0.07, 0.05); boite(-2, 5, 12, 15, 5, 0.1, 0.95, 0.78, 0.52); boite(3, -3, 12, 12, 3, 0.1, 0.30, 0.22, 0.14);
    for (var i = 0; i < 9; i++) boite(-9 + i * 2.2, 1.2, 10.4, 0.22, 8, 0.1, [0.3, 3, 0.6, 0.2, 2, 3.4, 0.5, 1.6, 0.2][i], [0.24, 2.4, 0.5, 0.2, 1.6, 2.7, 0.4, 1.3, 0.2][i], [0.16, 1.5, 0.3, 0.2, 1, 1.7, 0.3, 0.9, 0.2][i]);
    var tx = pm.fromScene(s, 0.02).texture; pm.dispose(); return tx;
  }

  /* ---------- l'essaim ---------- */
  function Essaim(n) {
    this.n = n;
    var g = blocDoux(); this.lum = new THREE.InstancedBufferAttribute(new Float32Array(n), 1); this.lum.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aLum', this.lum);
    var mat = this.mat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.94, roughness: 0.27, envMapIntensity: 1.15 });
    mat.onBeforeCompile = function (s) {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aLum;varying float vLum;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLum=aLum;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLum;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vLum;');
    };
    var m = this.mesh = new THREE.InstancedMesh(g, mat, n); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); m.instanceColor.setUsage(THREE.DynamicDrawUsage);
    var mm = this.matMir = mat.clone();
    mm.onBeforeCompile = function (s) {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aLum;varying float vLum;varying float vWy;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLum=aLum;').replace('#include <project_vertex>', '#include <project_vertex>\nvWy=(modelMatrix*instanceMatrix*vec4(transformed,1.)).y;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLum;varying float vWy;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vLum;if(vWy>0.)discard;').replace('#include <output_fragment>', '#include <output_fragment>\ngl_FragColor.rgb*=exp(vWy*.42);');
    };
    mm.customProgramCacheKey = function () { return 'miroir'; };
    miroir = new THREE.InstancedMesh(g, mm, n); miroir.instanceMatrix = m.instanceMatrix; miroir.instanceColor = m.instanceColor; miroir.frustumCulled = false; miroir.scale.y = -1;
    this.a = new Float32Array(n * 14); this.b = new Float32Array(n * 14); this.c = new Float32Array(n * 14); /* pos3 quat4 ech3 coul3 lum1 */
    this.t0 = new Float32Array(n); this.du = new Float32Array(n).fill(1); this.sw = new Float32Array(n * 3); this.vie = new Array(n).fill(null); this.rebond = new Uint8Array(n);
    var R = U.alea(5);
    for (var i = 0; i < n; i++) { var o = i * 14, an = R() * TAU, r = 6 + R() * 22; [this.a, this.b, this.c].forEach(function (z) { z[o] = Math.cos(an) * r; z[o + 1] = R() * 16; z[o + 2] = Math.sin(an) * r; z[o + 6] = 1; z[o + 10] = 0.9; z[o + 11] = 0.6; z[o + 12] = 0.25; }); }
    this.R = R; this.actifs = 0; this.ondes = [];
  }
  var _e = new THREE.Euler(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _ax = new THREE.Vector3();
  /* blocs : [{p:[x,y,z], s:[l,h,p], c:'#', l:lumière, r:[rx,ry,rz], tour:{c:[x,y,z],ax:'x|y|z',v}, vague:{a,f,ph}}] */
  Essaim.prototype.forme = function (blocs, o) {
    o = o || {}; var n = this.n, t = M.t, du = o.duree || 1.15, et = o.etale == null ? 0.55 : o.etale, R = this.R, nb = Math.min(blocs.length, n), change = 0, force = !!o.force;
    if (blocs.length > n) console.warn('essaim plein', blocs.length);
    for (var i = 0; i < n; i++) {
      var j = i * 14, B = this.b, b = blocs[i], k, dif = false, nv;
      if (i < nb) {
        var r = b.r; if (r) _q.setFromEuler(_e.set(r[0], r[1], r[2])); else _q.set(0, 0, 0, 1);
        var cc = lin(b.c || C.or);
        nv = [b.p[0], b.p[1], b.p[2], _q.x, _q.y, _q.z, _q.w, b.s[0], b.s[1], b.s[2], cc[0], cc[1], cc[2], b.l || 0];
        this.vie[i] = b.tour || b.vague ? b : null; this.rebond[i] = b.reb ? 1 : 0;
      } else {
        if (B[j + 7] === 0 && B[j + 8] === 0) continue;
        nv = [B[j] * 1.25, -0.6, B[j + 2] * 1.25, B[j + 3], B[j + 4], B[j + 5], B[j + 6], 0, 0, 0, B[j + 10], B[j + 11], B[j + 12], 0]; this.vie[i] = null;
      }
      for (k = 0; k < 14; k++) if (Math.abs(nv[k] - B[j + k]) > 1e-4) { dif = true; break; }
      if (!dif && !force) continue;
      change++;
      for (k = 0; k < 14; k++) { this.a[j + k] = this.c[j + k]; B[j + k] = nv[k]; }
      var dx = nv[0] - this.a[j], dy = nv[1] - this.a[j + 1], dz = nv[2] - this.a[j + 2], L = Math.sqrt(dx * dx + dy * dy + dz * dz);
      var w = Math.min(L, 9) * (o.tourbillon == null ? 0.26 : o.tourbillon);
      this.sw[i * 3] = (R() - 0.5) * w * 1.6; this.sw[i * 3 + 1] = R() * w * 1.1; this.sw[i * 3 + 2] = (R() - 0.5) * w * 1.6;
      var dl = o.ordre === 'x' ? (nv[0] + 12) / 24 : o.ordre === 'y' ? nv[1] / 10 : o.ordre === 'i' ? i / Math.max(1, nb) : R();
      this.t0[i] = t + (o.delai || 0) + U.borne(dl, 0, 1.2) * et; this.du[i] = du * (0.8 + R() * 0.4);
    }
    this.actifs = nb; return change;
  };
  Essaim.prototype.onde = function (x, z, f) { this.ondes.push({ x: x, z: z, t: M.t, f: f == null ? 1 : f }); if (this.ondes.length > 3) this.ondes.shift(); };
  Essaim.prototype.maj = function () {
    var n = this.n, t = M.t, A = this.a, B = this.b, K = this.c, im = this.mesh.instanceMatrix.array, ic = this.mesh.instanceColor.array, il = this.lum.array, k, on = this.ondes;
    for (var i = 0; i < n; i++) {
      var j = i * 14, e = (t - this.t0[i]) / this.du[i];
      if (e < 1) {
        e = e < 0 ? 0 : e; var ee = this.rebond[i] ? U.rebond(e) : U.inout(e), sn = Math.sin(PI * ee);
        for (k = 0; k < 3; k++) K[j + k] = A[j + k] + (B[j + k] - A[j + k]) * ee + this.sw[i * 3 + k] * sn;
        _q.set(A[j + 3], A[j + 4], A[j + 5], A[j + 6]); _q2.set(B[j + 3], B[j + 4], B[j + 5], B[j + 6]); _q.slerp(_q2, ee);
        if (sn > 0.01) { _ax.set(this.sw[i * 3 + 2], this.sw[i * 3] + 0.01, -this.sw[i * 3 + 1]).normalize(); _q2.setFromAxisAngle(_ax, sn * 1.7); _q.multiply(_q2); }
        K[j + 3] = _q.x; K[j + 4] = _q.y; K[j + 5] = _q.z; K[j + 6] = _q.w;
        for (k = 7; k < 14; k++) K[j + k] = A[j + k] + (B[j + k] - A[j + k]) * ee;
        K[j + 13] += sn * 0.5;
      } else if (K[j + 7] !== B[j + 7] || K[j + 13] !== B[j + 13] || K[j] !== B[j] || K[j + 1] !== B[j + 1]) { for (k = 0; k < 14; k++) K[j + k] = B[j + k]; }
      var s0 = K[j + 7]; if (s0 < 1e-4 && K[j + 8] < 1e-4) { im[i * 16] = im[i * 16 + 5] = im[i * 16 + 10] = 0; im[i * 16 + 15] = 1; im[i * 16 + 13] = -50; il[i] = 0; continue; }
      var x = K[j], y = K[j + 1], z = K[j + 2]; _q.set(K[j + 3], K[j + 4], K[j + 5], K[j + 6]);
      var v = this.vie[i];
      if (v) {
        var po = U.borne((t - this.t0[i]) / this.du[i], 0, 1);
        if (v.vague) y += v.vague.a * Math.sin(v.vague.f * t + v.vague.ph) * po;
        if (v.tour) {
          var an = v.tour.v * t * po, ca = Math.cos(an), sa = Math.sin(an), cx = x - v.tour.c[0], cy = y - v.tour.c[1], cz = z - v.tour.c[2];
          if (v.tour.ax === 'z') { x = v.tour.c[0] + cx * ca - cy * sa; y = v.tour.c[1] + cx * sa + cy * ca; _q2.setFromAxisAngle(_ax.set(0, 0, 1), an); }
          else if (v.tour.ax === 'y') { x = v.tour.c[0] + cx * ca + cz * sa; z = v.tour.c[2] - cx * sa + cz * ca; _q2.setFromAxisAngle(_ax.set(0, 1, 0), an); }
          else { y = v.tour.c[1] + cy * ca - cz * sa; z = v.tour.c[2] + cy * sa + cz * ca; _q2.setFromAxisAngle(_ax.set(1, 0, 0), an); }
          _q.premultiply(_q2);
        }
      }
      y += Math.sin(t * 0.7 + i * 1.7) * 0.012;
      for (k = 0; k < on.length; k++) { var ag = t - on[k].t; if (ag < 2) { var rr = Math.hypot(x - on[k].x, z - on[k].z), dd = rr - ag * 15; y += on[k].f * 0.75 * Math.exp(-dd * dd * 0.35) * (1 - ag / 2); } }
      _m.compose(_p.set(x, y, z), _q, _s.set(s0, K[j + 8], K[j + 9])); _m.toArray(im, i * 16);
      ic[i * 3] = K[j + 10]; ic[i * 3 + 1] = K[j + 11]; ic[i * 3 + 2] = K[j + 12]; il[i] = K[j + 13];
    }
    this.mesh.instanceMatrix.needsUpdate = true; this.mesh.instanceColor.needsUpdate = true; this.lum.needsUpdate = true;
  };

  /* ---------- sol : un cadran gravé, qui se remplit d'or avec la progression ---------- */
  function creerSol() {
    var m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { t: { value: 0 }, prog: { value: 0 }, teinte: { value: new THREE.Color(1, 0.7, 0.3) }, ondes: { value: [new THREE.Vector4(0, 0, -9, 0), new THREE.Vector4(0, 0, -9, 0), new THREE.Vector4(0, 0, -9, 0)] }, force: { value: 1 } },
      vertexShader: 'varying vec2 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: BRUIT + 'uniform float t,prog,force;uniform vec3 teinte;uniform vec4 ondes[3];varying vec2 vP;' +
        'float trait(float d,float w){float a=fwidth(d);return 1.-smoothstep(w,w+a*1.5,abs(d));}' +
        'void main(){float r=length(vP);float a=atan(vP.x,-vP.y);float an=a/6.2831853+.5;an=fract(an+.5);' +
        'vec3 or=vec3(1.,.70,.30);float g=0.;' +
        'float k60=abs(fract(an*60.+.5)-.5)/60.*6.2831853*r;float k12=abs(fract(an*12.+.5)-.5)/12.*6.2831853*r;' +
        'g+=(1.-smoothstep(.03,.05+fwidth(k60),k60))*step(12.6,r)*step(r,13.3)*.55;' +
        'g+=(1.-smoothstep(.09,.12+fwidth(k12),k12))*step(12.2,r)*step(r,13.7)*.9;' +
        'g+=trait(r-14.2,.02)*.55+trait(r-11.8,.012)*.28+trait(r-6.,.01)*.12;' +
        'float fait=step(an,prog);float pis=smoothstep(14.42,14.5,r)*(1.-smoothstep(14.82,14.9,r));' +
        'vec3 col=or*g*.55;col+=pis*mix(vec3(.10,.07,.035),or*1.9,fait);col+=pis*fait*or*exp(-abs(an-prog)*60.)*4.;' +
        'float balai=fract(an-t/60.);col+=or*exp(-balai*70.)*step(12.2,r)*step(r,14.2)*.5;' +
        'for(int i=0;i<3;i++){float ag=ondes[i].z;if(ag>=0.&&ag<2.2){float d=length(vP-ondes[i].xy)-ag*15.;col+=(or*.7+teinte*.6)*exp(-d*d*1.6)*(1.-ag/2.2)*smoothstep(0.,.35,ag)*ondes[i].w*1.1;}}' +
        'col+=teinte*exp(-r*r*.012)*.05;float n=fbm(vP*.55+t*.03);col*=.82+.36*n;' +
        'float loin=exp(-r*r*.0016);float base=mix(.985,.80,exp(-r*r*.006))-n*.05;' +
        'gl_FragColor=vec4(col*loin*force+vec3(.006,.005,.004),clamp(base+g*.2,0.,1.)*(1.-smoothstep(38.,96.,r)));}'
    });
    var p = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), m); p.rotation.x = -PI / 2; p.renderOrder = 2; return p;
  }
  function creerCiel() {
    var m = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, depthTest: false,
      uniforms: { t: { value: 0 }, a: { value: new THREE.Color(0.05, 0.03, 0.01) }, b: { value: new THREE.Color(0.004, 0.004, 0.006) } },
      vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.9999;}',
      fragmentShader: BRUIT + 'uniform float t;uniform vec3 a,b;varying vec3 vD;void main(){vec3 d=normalize(vD);float h=d.y;float an=atan(d.x,d.z);' +
        'float n=fbm(vec2(an*2.4+t*.01,h*3.2-t*.015)),n2=fbm(vec2(an*4.-t*.012,h*2.6+3.));' +
        'float hz=exp(-abs(h-.02)*4.6);vec3 c=b+a*(hz*.95+.30*smoothstep(.35,.85,n)*exp(-abs(h-.25)*2.4));c+=a*hz*n2*.55;' +
        'float r=pow(max(0.,sin(an*9.+n*3.)),10.)*exp(-max(h,0.)*3.)*smoothstep(-.02,.1,h);c+=a*r*.22;gl_FragColor=vec4(max(c,0.),1.);}'
    });
    var s = new THREE.Mesh(new THREE.SphereGeometry(200, 32, 20), m); s.frustumCulled = false; s.renderOrder = -10; return s;
  }
  function creerPoussiere(n) {
    var g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n), R = U.alea(11);
    for (var i = 0; i < n; i++) { p[i * 3] = (R() - 0.5) * 46; p[i * 3 + 1] = R() * 18; p[i * 3 + 2] = (R() - 0.5) * 46; s[i] = R(); }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 1));
    var m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { t: { value: 0 }, px: { value: 1 }, c: { value: new THREE.Color(1, 0.8, 0.5) }, chute: { value: 0 }, taille: { value: 1 }, f: { value: 1 } },
      vertexShader: 'attribute float s;uniform float t,px,chute,taille;varying float vA;void main(){vec3 p=position;p.y=mod(p.y+t*(mix(.18,-.5,step(.001,chute))*(.4+s)*(1.+abs(chute)*9.*s)),18.);p.x+=sin(t*.3+s*40.)*1.2;p.z+=cos(t*.24+s*70.)*1.2;vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(26.,px*taille*(1.2+s*3.4)*16./-v.z);vA=(.25+.75*s)*smoothstep(0.,2.,p.y)*smoothstep(18.,13.,p.y)*smoothstep(1.5,5.,-v.z);}',
      fragmentShader: 'uniform vec3 c;uniform float f;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*4.)*(1.-smoothstep(.8,1.,d));gl_FragColor=vec4(c*a*vA*.55*f,1.);}' });
    var o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 5; return o;
  }
  function Eclats(n) {
    this.n = n; this.i = 0; this.p = new Float32Array(n * 3); this.v = new Float32Array(n * 3); this.c = new Float32Array(n * 3); this.a = new Float32Array(n); this.d = new Float32Array(n).fill(1);
    var g = this.g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('c', new THREE.BufferAttribute(this.c, 3)); g.setAttribute('a', new THREE.BufferAttribute(this.a, 1));
    this.o = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { px: { value: 1 } },
      vertexShader: 'attribute vec3 c;attribute float a;uniform float px;varying vec3 vC;void main(){vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=a<=0.?0.:min(40.,px*(1.5+a*5.)*18./-v.z);vC=c*a*a;}',
      fragmentShader: 'varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*exp(-d*d*5.)*2.6*(1.-smoothstep(.8,1.,d)),1.);}' }));
    this.o.frustumCulled = false; this.o.renderOrder = 6;
  }
  Eclats.prototype.gerbe = function (x, y, z, coul, n, f) {
    var k = lin(coul || C.or2); n = Math.round((n || 40) * (M.qualite < 0.7 ? 0.5 : 1)); f = f || 6;
    for (var q = 0; q < n; q++) { var i = this.i = (this.i + 1) % this.n, a = Math.random() * TAU, u = Math.random() * 2 - 1, s = Math.sqrt(1 - u * u), w = f * (0.25 + Math.random()); this.p[i * 3] = x; this.p[i * 3 + 1] = y; this.p[i * 3 + 2] = z; this.v[i * 3] = Math.cos(a) * s * w; this.v[i * 3 + 1] = Math.abs(u) * w * 1.1 + 1; this.v[i * 3 + 2] = Math.sin(a) * s * w; this.c[i * 3] = k[0]; this.c[i * 3 + 1] = k[1]; this.c[i * 3 + 2] = k[2]; this.a[i] = 1; this.d[i] = 0.7 + Math.random() * 1.1; }
  };
  Eclats.prototype.maj = function (dt) {
    for (var i = 0; i < this.n; i++) if (this.a[i] > 0) { var j = i * 3; this.a[i] = Math.max(0, this.a[i] - dt / this.d[i]); this.v[j + 1] -= 7.5 * dt; var fr = Math.exp(-1.3 * dt); this.v[j] *= fr; this.v[j + 2] *= fr; this.p[j] += this.v[j] * dt; this.p[j + 1] += this.v[j + 1] * dt; this.p[j + 2] += this.v[j + 2] * dt; if (this.p[j + 1] < 0.05) { this.p[j + 1] = 0.05; this.v[j + 1] *= -0.42; } }
    this.g.attributes.position.needsUpdate = this.g.attributes.a.needsUpdate = this.g.attributes.c.needsUpdate = true;
  };
  function creerFaisceaux() {
    var g = new THREE.Group(), geo = new THREE.CylinderGeometry(0.25, 3.4, 26, 40, 1, true);
    var m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(1, 0.75, 0.4) }, f: { value: 0.5 }, t: { value: 0 } },
      vertexShader: 'varying vec2 vU;varying vec3 vN,vV;void main(){vU=uv;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-p.xyz;gl_Position=projectionMatrix*p;}',
      fragmentShader: BRUIT + 'uniform vec3 c;uniform float f,t;varying vec2 vU;varying vec3 vN,vV;void main(){float b=pow(abs(dot(normalize(vN),normalize(vV)))+1e-4,2.6);float vy=clamp(vU.y,0.,1.);float h=vy*sqrt(vy)*smoothstep(0.,.25,vy);float n=.65+.5*vn(vec2(vU.x*14.+t*.1,vU.y*3.-t*.12));gl_FragColor=vec4(c*b*h*n*f*.12,1.);}' });
    [[0, 0, 0], [-9, -8, 0.24], [9, -9, -0.24]].forEach(function (a) { var q = new THREE.Mesh(geo, m); q.position.set(a[0], 12.6, a[1]); q.rotation.z = a[2]; q.renderOrder = 4; g.add(q); });
    g.mat = m; return g;
  }

  /* ---------- image finale : halo, vignette, grain, aberration ---------- */
  var post = {};
  function passe(frag, u) { return new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: frag }); }
  function creerPost() {
    post.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); post.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); post.q.frustumCulled = false; post.sc = new THREE.Scene(); post.sc.add(post.q);
    post.clair = passe('uniform sampler2D a;uniform vec2 px;varying vec2 vU;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x+=2)for(int y=-1;y<=1;y+=2)c+=min(texture2D(a,vU+vec2(x,y)*px).rgb,vec3(12.));c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.85,2.4,l),1.);}', { a: { value: null }, px: { value: new THREE.Vector2() } });
    post.flou = passe('uniform sampler2D a;uniform vec2 d;varying vec2 vU;void main(){vec3 c=texture2D(a,vU).rgb*.227;c+=(texture2D(a,vU+d*1.385).rgb+texture2D(a,vU-d*1.385).rgb)*.316;c+=(texture2D(a,vU+d*3.231).rgb+texture2D(a,vU-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}', { a: { value: null }, d: { value: new THREE.Vector2() } });
    post.fin = passe(BRUIT + 'uniform sampler2D a,b1,b2;uniform float t,ca,flash,calme,bloom,noir,asp;varying vec2 vU;' +
      'vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}' +
      'void main(){vec2 c=vU-.5;float r2=dot(c*vec2(min(asp,1.6),1.),c*vec2(min(asp,1.6),1.));vec2 o=c*(ca*.05+.0012)*(.3+r2*3.);' +
      'vec3 s=vec3(texture2D(a,vU-o).r,texture2D(a,vU).g,texture2D(a,vU+o).b);' +
      's+=(texture2D(b1,vU).rgb*.55+texture2D(b2,vU).rgb*.75)*bloom;s+=vec3(1.,.82,.52)*flash*(.10+r2*.9);' +
      's=mix(s,vec3(dot(s,vec3(.3,.55,.15)))*vec3(1.02,.98,.92),calme*.2);s=aces(s*1.02);s*=1.-smoothstep(.10,.75,r2)*(.62+calme*.22);' +
      's=pow(s,vec3(1./2.2));s+=(h21(vU*913.+fract(t)*7.)-.5)*.028;s*=noir;gl_FragColor=vec4(s,1.);}',
      { a: { value: null }, b1: { value: null }, b2: { value: null }, t: { value: 0 }, ca: { value: 0 }, flash: { value: 0 }, calme: { value: 0 }, bloom: { value: 1 }, noir: { value: 1 }, asp: { value: 1 } });
  }
  function cibles() {
    ['rt', 'h1', 'h1b', 'h2', 'h2b'].forEach(function (k) { if (post[k]) post[k].dispose(); });
    var w = Math.max(2, Math.floor(M.w * M.dpr)), h = Math.max(2, Math.floor(M.h * M.dpr)), o = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
    post.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true, samples: M.qualite >= 1 ? 4 : 2 });
    var a = [Math.max(2, w >> 2), Math.max(2, h >> 2)], b = [Math.max(2, w >> 4), Math.max(2, h >> 4)];
    post.h1 = new THREE.WebGLRenderTarget(a[0], a[1], o); post.h1b = new THREE.WebGLRenderTarget(a[0], a[1], o); post.h2 = new THREE.WebGLRenderTarget(b[0], b[1], o); post.h2b = new THREE.WebGLRenderTarget(b[0], b[1], o);
  }
  function tirer(mat, cible) { post.q.material = mat; rendu.setRenderTarget(cible); rendu.render(post.sc, post.cam); }

  /* ---------- caméra ---------- */
  var V = M.vue = { a: 0.5, e: 0.25, r: 34, x: 0, y: 3, z: 0, f: 36, ox: 0, oy: 0, roll: 0 }, VA = Object.assign({}, V), VB = Object.assign({}, V), vt0 = 0, vdu = 0.01, souris = { x: 0, y: 0, sx: 0, sy: 0 };
  M.cadrer = function (o, duree) {
    var cle, neuf = Object.assign({}, VB, o), dif = false; for (cle in neuf) if (cle !== 'ox' && cle !== 'oy' && Math.abs(neuf[cle] - VB[cle]) > 1e-3) dif = true;
    if (!dif && duree !== 0) return;
    VA = Object.assign({}, V); VB = neuf; vt0 = M.t; vdu = duree == null ? 1.7 : Math.max(0.001, duree);
  };
  function majCam(dt) {
    var e = U.inout((M.t - vt0) / vdu), k; for (k in VB) if (k !== 'ox' && k !== 'oy') V[k] = U.mel(VA[k], VB[k], e);
    souris.sx = U.amorti(souris.sx, souris.x, 2.4, dt); souris.sy = U.amorti(souris.sy, souris.y, 2.4, dt);
    var t = M.t, a = V.a + souris.sx * 0.16 + Math.sin(t * 0.11) * 0.075, el = V.e - souris.sy * 0.07 + Math.sin(t * 0.17) * 0.018, vit = Math.sin(PI * U.borne((M.t - vt0) / vdu, 0, 1));
    var r = V.r * M.recul * (1 + Math.sin(t * 0.09) * 0.012);
    var sh = M.fx.secousse, sx = (Math.sin(t * 71) + Math.sin(t * 113.7)) * sh * 0.12, sy = (Math.sin(t * 83.3) + Math.sin(t * 97.1)) * sh * 0.12;
    cam.position.set(V.x + Math.sin(a) * Math.cos(el) * r + sx, Math.max(0.35, V.y + Math.sin(el) * r + sy), V.z + Math.cos(a) * Math.cos(el) * r);
    cam.up.set(Math.sin(V.roll + sh * 0.01 * Math.sin(t * 60)), 1, 0).normalize(); cam.lookAt(V.x + sx * 0.5, V.y + sy * 0.5, V.z);
    cam.fov = V.f + (vdu > 0.5 ? vit * 5 : 0) + M.fx.ca * 3;
    var ox = V.ox * M.w, oy = V.oy * M.h; cam.aspect = M.w / M.h; cam.setViewOffset(M.w, M.h, -ox, -oy, M.w, M.h); cam.updateProjectionMatrix();
  }

  /* ---------- ambiance de chaque semaine ---------- */
  var amb = { a: new THREE.Color(0.05, 0.03, 0.01), pa: new THREE.Color(0.05, 0.03, 0.01), p: new THREE.Color(1, 0.8, 0.5), pp: new THREE.Color(1, 0.8, 0.5), chute: 0, f: 0.5, pf: 0.5 };
  M.ambiance = function (o) { if (o.ciel) amb.a.set(o.ciel).convertSRGBToLinear().multiplyScalar(o.cielF || 0.34); if (o.poudre) amb.p.set(o.poudre).convertSRGBToLinear(); amb.chute = o.chute || 0; amb.f = o.faisceau == null ? 0.5 : o.faisceau; poussiere.material.uniforms.taille.value = o.taille || 1; };

  M.taille = function () {
    var w = M.canvas.clientWidth || window.innerWidth, h = M.canvas.clientHeight || window.innerHeight; if (!w || !h) return;
    var maxi = M.tactile ? 1.6 : 1.75, dpr = Math.min(window.devicePixelRatio || 1, maxi) * M.echelle;
    if (w === M.w && h === M.h && dpr === M.dpr) return;
    M.w = w; M.h = h; M.dpr = dpr; M.portrait = h > w * 1.05; M.recul = M.portrait ? U.borne(0.98 + (0.62 - w / h) * 1.2, 1, 1.5) : U.borne(1.55 / (w / h), 0.96, 1.35);
    rendu.setPixelRatio(dpr); rendu.setSize(w, h, false); cibles(); poussiere.material.uniforms.px.value = eclats.o.material.uniforms.px.value = dpr;
  };
  M.init = function (canvas) {
    if (!THREE) return false;
    try { rendu = new THREE.WebGLRenderer({ canvas: canvas, antialias: false, alpha: false, stencil: false, depth: false, powerPreference: 'high-performance' }); } catch (e) { return false; }
    if (!rendu.capabilities.isWebGL2) return false;
    M.canvas = canvas; M.rendu = rendu; M.tactile = window.matchMedia && matchMedia('(pointer: coarse)').matches; M.echelle = 1; M.qualite = M.tactile ? 0.8 : 1; M.recul = 1;
    rendu.toneMapping = THREE.NoToneMapping; rendu.outputEncoding = THREE.LinearEncoding; rendu.autoClear = true; rendu.setClearColor(0x000000, 1);
    scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0x060403, 0.013); cam = new THREE.PerspectiveCamera(36, 1, 0.1, 500); M.cam = cam;
    scene.environment = environnement([1, 1, 1]);
    var cle = new THREE.DirectionalLight(0xffe2b0, 1.5); cle.position.set(-7, 12, 9); scene.add(cle);
    var contre = new THREE.DirectionalLight(0x9fc4ff, 0.9); contre.position.set(8, 5, -10); scene.add(contre);
    ciel = creerCiel(); scene.add(ciel); essaim = M.essaim = new Essaim(M.N); scene.add(miroir); sol = creerSol(); scene.add(sol); scene.add(essaim.mesh); essaim.mesh.renderOrder = 3; miroir.renderOrder = 1;
    poussiere = creerPoussiere(M.tactile ? 260 : 520); scene.add(poussiere); eclats = M.eclats = new Eclats(700); scene.add(eclats.o); faisceaux = creerFaisceaux(); scene.add(faisceaux);
    creerPost(); M.taille(); M.pret = true;
    window.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; souris.x = e.clientX / window.innerWidth * 2 - 1; souris.y = e.clientY / window.innerHeight * 2 - 1; }, { passive: true });
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); if (M.canvas !== canvas) return; M.pret = false; arret = true; if (M.perdu) M.perdu(); });
    return true;
  };
  M.prog = 0; var progV = 0;
  /* secousse, onde, éclair : les coups forts */
  M.impact = function (f, x, z) { f = f == null ? 1 : f; if (M.sobre) f *= 0.25; M.fx.secousse = Math.max(M.fx.secousse, f); M.fx.ca = Math.max(M.fx.ca, f); M.fx.flash = Math.max(M.fx.flash, f * 0.42); essaim.onde(x || 0, z || 0, f * 0.8); var o = sol.material.uniforms.ondes.value, i = M._io = ((M._io || 0) + 1) % 3; o[i].set(x || 0, z || 0, 0, f); };
  M.maj = function (dt) {
    dt = Math.min(dt, 0.05); M.dt = dt; M.t += dt; var t = M.t, fx = M.fx, su = sol.material.uniforms;
    fx.secousse *= Math.exp(-4.2 * dt); fx.ca *= Math.exp(-3.2 * dt); fx.flash *= Math.exp(-5 * dt); fx.calme = U.amorti(fx.calme, M.calme ? 1 : 0, 1.8, dt); fx.noir = U.amorti(fx.noir, M.noir == null ? 1 : M.noir, 5, dt);
    progV = U.amorti(progV, M.prog, 2.2, dt); su.t.value = t; su.prog.value = progV; su.force.value = 1 - fx.calme * 0.6;
    su.ondes.value.forEach(function (o) { if (o.z >= 0) o.z = o.z > 2.4 ? -9 : o.z + dt; });
    amb.pa.lerp(amb.a, 1 - Math.exp(-1.6 * dt)); amb.pp.lerp(amb.p, 1 - Math.exp(-1.6 * dt)); amb.pf = U.amorti(amb.pf, amb.f, 1.5, dt);
    ciel.material.uniforms.a.value.copy(amb.pa).multiplyScalar(1 - fx.calme * 0.55); ciel.material.uniforms.t.value = t; su.teinte.value.copy(amb.pa).multiplyScalar(6);
    poussiere.material.uniforms.t.value = t; poussiere.material.uniforms.c.value.copy(amb.pp); poussiere.material.uniforms.chute.value = amb.chute;
    faisceaux.mat.uniforms.t.value = t; faisceaux.mat.uniforms.f.value = amb.pf * (1 - fx.calme * 0.3); faisceaux.mat.uniforms.c.value.copy(amb.pp);
    essaim.maj(); eclats.maj(dt); majCam(dt);
  };
  M.dessiner = function () {
    var f = M.fx;
    rendu.setRenderTarget(post.rt); rendu.render(scene, cam);
    post.clair.uniforms.a.value = post.rt.texture; post.clair.uniforms.px.value.set(1 / post.rt.width, 1 / post.rt.height); tirer(post.clair, post.h1);
    post.flou.uniforms.a.value = post.h1.texture; post.flou.uniforms.d.value.set(1 / post.h1.width, 0); tirer(post.flou, post.h1b);
    post.flou.uniforms.a.value = post.h1b.texture; post.flou.uniforms.d.value.set(0, 1 / post.h1.height); tirer(post.flou, post.h1);
    var w2 = post.h2.width, h2 = post.h2.height; post.flou.uniforms.a.value = post.h1.texture; post.flou.uniforms.d.value.set(1.2 / post.h1.width, 1.2 / post.h1.height); tirer(post.flou, post.h2);
    for (var k = 0; k < 2; k++) { post.flou.uniforms.a.value = post.h2.texture; post.flou.uniforms.d.value.set((k ? 1.35 : 0.8) / w2, 0); tirer(post.flou, post.h2b); post.flou.uniforms.a.value = post.h2b.texture; post.flou.uniforms.d.value.set(0, (k ? 1.35 : 0.8) / h2); tirer(post.flou, post.h2); }
    var u = post.fin.uniforms; u.a.value = post.rt.texture; u.b1.value = post.h1.texture; u.b2.value = post.h2.texture; u.t.value = M.t; u.ca.value = f.ca; u.flash.value = f.flash; u.calme.value = f.calme; u.bloom.value = f.bloom; u.noir.value = f.noir; u.asp.value = M.w / M.h;
    tirer(post.fin, null);
  };
  var _pj = new THREE.Vector3();
  M.projeter = function (p) { _pj.set(p[0], p[1], p[2]).project(cam); return { x: (_pj.x * 0.5 + 0.5) * M.w, y: (-_pj.y * 0.5 + 0.5) * M.h, z: _pj.z }; };

  /* boucle, avec qualité qui s'adapte à l'appareil */
  var moy = 16, der = 0, arret = true, compteur = 0;
  function boucle(n) {
    if (arret) return; requestAnimationFrame(boucle);
    var d = Math.min(120, n - der); der = n; if (document.hidden) return;
    moy = moy * 0.94 + d * 0.06; compteur++;
    if (compteur > 90) { if (moy > 27 && M.echelle > 0.55) { M.echelle = Math.max(0.55, M.echelle - 0.15); compteur = 0; M.dpr = 0; M.taille(); } else if (moy > 34 && M.qualite > 0.5) { M.qualite = 0.5; compteur = 0; M.dpr = 0; M.taille(); } }
    M.taille(); if (M.avant) M.avant(d / 1000); M.maj(d / 1000); M.dessiner(); if (M.apres) M.apres();
  }
  M.marche = function () { if (!arret) return; arret = false; der = performance.now(); compteur = 0; requestAnimationFrame(boucle); };
  M.stop = function () { arret = true; };
})(window.TFI);
/* Trading Family · Défis et livrables en immersion
   2/5 · Les formes : tout ce que la matière sait construire (bougies, mots, engrenages, cadrans, courbes…). */
(function (T) {
  'use strict';
  var U = T.U, C = T.C, PI = Math.PI, TAU = PI * 2;
  function B(x, y, z, l, h, p, c, lum, o) { var b = { p: [x, y, z], s: [l, h, p], c: c || C.or, l: lum || 0 }; if (o) for (var k in o) b[k] = o[k]; return b; }
  var F = T.F = { B: B };

  /* séries de prix, tirées toujours pareil pour une même graine */
  F.serie = function (n, type, graine) {
    var R = U.alea(graine || 3), r = [], p = 0, i;
    var cible = function (x) {
      switch (type) {
        case 'Hausse': case 'Haussière': case 'Montants': return x * 4.6 + Math.sin(x * 15) * 0.55;
        case 'Baisse': case 'Baissière': case 'Descendants': return (1 - x) * 4.6 + Math.sin(x * 15) * 0.55;
        case 'Accumulation': return x < 0.3 ? 2.6 - x * 7 : x < 0.8 ? 0.55 + Math.sin(x * 34) * 0.5 : 0.7 + (x - 0.8) * 8;
        case 'Distribution': return x < 0.3 ? 1 + x * 11 : x < 0.8 ? 4.1 + Math.sin(x * 34) * 0.5 : 4 - (x - 0.8) * 9;
        case 'Creux': return 4 - Math.sin(x * PI) * 3.4;
        case 'Sommet': return 0.6 + Math.sin(x * PI) * 3.8;
        case 'Cassure': return x < 0.62 ? 1.6 + Math.sin(x * 30) * 0.55 : 2 + (x - 0.62) * 8.4;
        case 'Echec': return x < 0.55 ? 1.6 + x * 3 : x < 0.68 ? 3.6 : 3.4 - (x - 0.68) * 9.5;
        default: return 2.2 + Math.sin(x * 21) * 1.05 + Math.sin(x * 9) * 0.35;
      }
    };
    p = cible(0);
    for (i = 0; i < n; i++) { var c = cible((i + 1) / n) + (R() - 0.5) * 0.5, o = p, a = 0.12 + R() * 0.42, b = 0.12 + R() * 0.42; r.push({ o: o, c: c, h: Math.max(o, c) + a, l: Math.min(o, c) - b }); p = c; }
    return r;
  };
  /* bougies japonaises */
  F.bougies = function (s, o) {
    o = o || {}; var x0 = o.x || 0, y0 = o.y == null ? 1 : o.y, z = o.z || 0, dx = o.dx || 0.56, e = o.e || 1, w = o.w || dx * 0.66, n = s.length, r = [];
    s.forEach(function (k, i) {
      var x = x0 + (i - (n - 1) / 2) * dx, up = k.c >= k.o, c = o.c || (up ? C.v : C.r), l = (o.l == null ? 0.22 : o.l) * (o.fin && i >= n - o.fin ? 5 : 1), m = (k.o + k.c) / 2, h = Math.max(0.09, Math.abs(k.c - k.o)) * e;
      r.push(B(x, y0 + m * e, z, w, h, w, c, l)); r.push(B(x, y0 + (k.h + k.l) / 2 * e, z, w * 0.16, Math.max(0.05, (k.h - k.l) * e), w * 0.16, c, l));
    });
    return r;
  };
  F.xDe = function (i, n, o) { o = o || {}; return (o.x || 0) + (i - (n - 1) / 2) * (o.dx || 0.56); };
  /* grande bougie seule, selon son nom */
  F.bougie = function (nom, x, y, z, e) {
    e = e || 1; var c = C.v, corps = 1.6, hb = 0.5, bb = 0.5, r = [];
    if (nom === 'Marteau') { corps = 0.9; hb = 0.12; bb = 2.6; } else if (nom === 'Étoile filante') { c = C.r; corps = 0.9; hb = 2.6; bb = 0.12; }
    else if (nom === 'Doji') { c = C.iv; corps = 0.12; hb = 1.7; bb = 1.7; } else if (nom === 'Grande bougie pleine') { corps = 3.6; hb = bb = 0.16; }
    if (/^Englobante/.test(nom || '')) {
      var h = /haussière/.test(nom); r.push(B(x - 1.05 * e, y + 2 * e, z, 0.8 * e, 1.1 * e, 0.8 * e, h ? C.r : C.v, 0.25), B(x - 1.05 * e, y + 2 * e, z, 0.12, 2 * e, 0.12, h ? C.r : C.v, 0.25));
      r.push(B(x + 0.3 * e, y + 2 * e, z, 1.15 * e, 2.7 * e, 1.15 * e, h ? C.v : C.r, 0.9), B(x + 0.3 * e, y + 2 * e, z, 0.16, 3.5 * e, 0.16, h ? C.v : C.r, 0.9)); return r;
    }
    var bas = y + bb * e; r.push(B(x, bas + corps * e / 2, z, 1.25 * e, corps * e, 1.25 * e, c, 0.7)); r.push(B(x, y + (hb + bb + corps) * e / 2, z, 0.17 * e, (hb + bb + corps) * e, 0.17 * e, c, 0.7)); return r;
  };
  F.niveau = function (y, o) { o = o || {}; return B(o.x || 0, y, o.z || 0, o.l || 15, o.h || 0.045, o.p || 0.7, o.c || C.or2, o.lum == null ? 0.9 : o.lum); };
  F.pointille = function (a, b, n, c, lum, e) { var r = []; e = e || 0.13; for (var i = 0; i < n; i++) { var t = n > 1 ? i / (n - 1) : 0; r.push(B(U.mel(a[0], b[0], t), U.mel(a[1], b[1], t), U.mel(a[2], b[2], t), e, e, e, c || C.or2, lum == null ? 1.6 : lum)); } return r; };
  F.trait = function (a, b, e, c, lum) { var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); return B((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, L, e || 0.1, e || 0.1, c || C.or2, lum == null ? 1.4 : lum, { r: [0, 0, Math.atan2(dy, dx)] }); };
  F.courbe = function (fn, n, o) { o = o || {}; var r = [], i, a, b; for (i = 0; i < n; i++) { a = fn(i / n); b = fn((i + 1) / n); r.push(F.trait([a[0], a[1], a[2] || o.z || 0], [b[0], b[1], b[2] || o.z || 0], o.e || 0.14, typeof o.c === 'function' ? o.c(i / n) : o.c, typeof o.lum === 'function' ? o.lum(i / n) : o.lum)); r[r.length - 1].s[0] *= 1.06; if (o.p) r[r.length - 1].s[2] = o.p; } return r; };
  F.fleche = function (a, b, c, lum, e) { e = e || 0.16; var an = Math.atan2(b[1] - a[1], b[0] - a[0]), l = 0.75, r = [F.trait(a, b, e, c, lum)];[2.55, -2.55].forEach(function (d) { r.push(F.trait(b, [b[0] + Math.cos(an + d) * l, b[1] + Math.sin(an + d) * l, b[2]], e, c, lum)); }); return r; };
  F.cadre = function (x, y, z, w, h, c, lum, e) { e = e || 0.09; return [B(x, y + h / 2, z, w + e, e, e, c, lum), B(x, y - h / 2, z, w + e, e, e, c, lum), B(x - w / 2, y, z, e, h, e, c, lum), B(x + w / 2, y, z, e, h, e, c, lum)]; };
  /* portique traversable, dans la profondeur */
  F.anneauX = function (x, y, h, p, c, lum, e) { return [B(x, y + h / 2, 0, e, e, p + e, c, lum), B(x, y - h / 2, 0, e, e, p + e, c, lum), B(x, y, p / 2, e, h, e, c, lum), B(x, y, -p / 2, e, h, e, c, lum)]; };
  /* grille de n cubes : fn(i) -> {c,l,h,y} */
  F.grille = function (n, col, o, fn) {
    o = o || {}; var r = [], d = o.d || 0.95, li = Math.ceil(n / col), e = o.e || d * 0.8;
    for (var i = 0; i < n; i++) { var a = fn ? fn(i) || {} : {}, h = a.h == null ? (o.h || e * 0.55) : a.h, x = (o.x || 0) + ((i % col) - (col - 1) / 2) * d, z = (o.z || 0) + (Math.floor(i / col) - (li - 1) / 2) * d; if (o.debout) r.push(B(x, (o.y || 0.6) + (li - 1 - Math.floor(i / col)) * d, o.z || 0, e, e, a.p || e * 0.6, a.c || o.c, a.l == null ? o.l : a.l, a.o)); else r.push(B(x, (o.y || 0) + (a.y || 0) + h / 2, z, e, h, a.p || e, a.c || o.c, a.l == null ? o.l : a.l, a.o)); }
    return r;
  };
  /* anneau vertical (face caméra) ou à plat */
  F.anneau = function (n, ray, o, fn) {
    o = o || {}; var r = [], x = o.x || 0, y = o.y || 0, z = o.z || 0, i, a0 = o.de || 0, a1 = o.a == null ? TAU : o.a, L = (a1 - a0) * ray / n * (o.jeu || 0.86);
    for (i = 0; i < n; i++) {
      var t = (i + 0.5) / n, an = a0 + (a1 - a0) * t, q = fn ? fn(i, t) || {} : {}, e = q.e || o.e || 0.3, p = q.p || o.p || e, rr = ray + (q.dr || 0), s = Math.sin(an), c = Math.cos(an), op = o.tour ? { tour: { c: [x, y, z], ax: o.plat ? 'y' : 'z', v: o.tour } } : {};
      if (o.plat) { op.r = [0, -an, 0]; r.push(B(x + s * rr, y + (q.h ? q.h / 2 : 0), z - c * rr, q.long || L, q.h || o.h || e, p, q.c || o.c, q.l == null ? o.l : q.l, op)); }
      else { op.r = [0, 0, -an]; r.push(B(x + s * rr, y + c * rr, z, q.long || L, e, p, q.c || o.c, q.l == null ? o.l : q.l, op)); }
    }
    return r;
  };
  F.engrenage = function (x, y, z, ray, dents, o) {
    o = o || {}; var v = o.v || 0, r = F.anneau(Math.max(16, dents * 2), ray, { x: x, y: y, z: z, e: ray * 0.2, p: o.p || 0.55, c: o.c || C.or, l: o.l || 0.03, tour: v || 1e-6, jeu: 1.05 });
    var t = function (e) { e.tour = { c: [x, y, z], ax: 'z', v: v || 1e-6 }; return e; }, i, a;
    for (i = 0; i < dents; i++) { a = i / dents * TAU; r.push(t(B(x + Math.sin(a) * ray * 1.17, y + Math.cos(a) * ray * 1.17, z, ray * TAU / dents * 0.46, ray * 0.24, (o.p || 0.55) * 0.92, o.cd || o.c || C.or, o.ld || o.l || 0.03, { r: [0, 0, -a] }))); }
    for (i = 0; i < 5; i++) { a = i / 5 * TAU; r.push(t(B(x + Math.sin(a) * ray * 0.47, y + Math.cos(a) * ray * 0.47, z, ray * 0.13, ray * 0.86, (o.p || 0.55) * 0.5, o.c || C.or, 0.02, { r: [0, 0, -a] }))); }
    r.push(t(B(x, y, z, ray * 0.36, ray * 0.36, (o.p || 0.55) * 1.5, o.moyeu || C.or2, o.lm || 0.2))); return r;
  };
  /* la montre Haute Précision, en matière. fait : nombre d'index allumés, rubis : 0..5 */
  F.montre = function (o) {
    o = o || {}; var y = o.y == null ? 5 : o.y, R = o.r || 4.4, z = o.z || 0, r = [];
    r = r.concat(F.anneau(72, R * 1.12, { y: y, z: z - 0.1, e: 0.34, p: 1.1, c: C.or, l: 0.04, jeu: 1.08 }), F.anneau(72, R * 1.2, { y: y, z: z - 0.25, e: 0.2, p: 0.7, c: C.laiton, l: 0.02, jeu: 1.08 }));
    r = r.concat(F.anneau(60, R * 0.98, { y: y, z: z, e: 0.17, p: 0.08, c: C.iv, l: 0.25 }, function (i, t) { return { long: i % 5 === 0 ? 0.01 : 0.05, e: 0.18 }; }));
    r = r.concat(F.anneau(12, R * 0.84, { y: y, z: z + 0.02, de: -PI / 12, a: TAU - PI / 12, p: 0.2 }, function (i) { var f = (o.index && o.index[i]) || 0; return { long: i % 3 === 0 ? 0.34 : 0.2, e: i % 3 === 0 ? 1.05 : 0.78, c: f ? C.or2 : C.laiton, l: f ? 1.7 * f : 0.03 }; }));
    r = r.concat(F.engrenage(-R * 0.28, y - R * 0.3, z - 0.42, R * 0.3, 14, { v: 0.5, c: C.laiton, p: 0.22 }), F.engrenage(R * 0.3, y - R * 0.16, z - 0.42, R * 0.22, 11, { v: -0.68, c: C.or, p: 0.22 }), F.engrenage(R * 0.02, y + R * 0.36, z - 0.42, R * 0.18, 9, { v: 0.9, c: C.or, p: 0.22 }));
    [[-0.28, -0.3], [0.3, -0.16], [0.02, 0.36], [-0.42, 0.22], [0.42, 0.34]].forEach(function (k, i) { var on = i < (o.rubis || 0); r.push(B(k[0] * R, y + k[1] * R, z + 0.05, 0.34, 0.34, 0.3, on ? '#FF1F4B' : C.n2, on ? 2.6 : 0.02, { r: [0, 0, PI / 4] })); });
    var ah = o.heure == null ? -0.9 : o.heure, am = o.minute == null ? 1 : o.minute, ai = function (an, L, e, c, l, zz, tour) { var b = B(Math.sin(an) * L * 0.42, y + Math.cos(an) * L * 0.42, zz, e, L * 1.16, 0.09, c, l, { r: [0, 0, -an] }); if (tour) b.tour = { c: [0, y, zz], ax: 'z', v: tour }; return b; };
    r.push(ai(ah, R * 0.5, 0.26, C.or2, 0.35, z + 0.32), ai(am, R * 0.78, 0.18, C.or2, 0.35, z + 0.46), ai(0, R * 0.92, 0.055, '#FF5A3C', 1.6, z + 0.58, -TAU / 60 * (o.vit || 1)));
    r.push(B(0, y, z + 0.4, 0.42, 0.42, 0.5, C.or2, 0.3, { r: [0, 0, PI / 4] }), B(R * 1.32, y, z - 0.1, 0.62, 0.72, 0.72, C.or, 0.05)); return r;
  };

  /* des mots écrits en blocs */
  var cv = null, cx, MEM = {};
  function trame(txt, lig) {
    var k = lig + '|' + txt; if (MEM[k]) return MEM[k];
    if (!cv) { cv = document.createElement('canvas'); cx = cv.getContext('2d', { willReadFrequently: true }); }
    var H = Math.round(lig * 1.75), ft = '800 ' + Math.round(lig * 1.42) + 'px Archivo, "Helvetica Neue", Arial, sans-serif'; cx.font = ft; var W = Math.ceil(cx.measureText(txt).width) + 6;
    cv.width = W; cv.height = H; cx.font = ft; cx.fillStyle = '#fff'; cx.textBaseline = 'alphabetic'; cx.fillText(txt, 3, Math.round(lig * 1.42));
    var d = cx.getImageData(0, 0, W, H).data, r = [], x, y, x0 = 1e9, x1 = 0;
    for (y = 0; y < H; y++) { var s = -1; for (x = 0; x <= W; x++) { var on = x < W && d[(y * W + x) * 4 + 3] > 118; if (on && s < 0) s = x; if (!on && s >= 0) { r.push([s, y, x - s]); x0 = Math.min(x0, s); x1 = Math.max(x1, x); s = -1; } } }
    return (MEM[k] = { r: r, x0: x0, x1: x1, base: Math.round(lig * 1.42), lig: lig });
  }
  F.mot = function (txt, o) {
    o = o || {}; txt = String(txt || '').trim(); if (!txt) return []; var lig = o.lig || 15, m = trame(txt, lig), larg = m.x1 - m.x0, h = o.h || 2, u = h / lig; var mx = T.M.portrait ? Math.min(o.max || 99, 11.4) : o.max; if (mx && larg * u > mx) u = mx / larg;
    var x = o.x || 0, y = o.y == null ? 3 : o.y, z = o.z || 0, haut = lig * u;
    return m.r.map(function (q) { return B(x + (q[0] + q[2] / 2 - (m.x0 + m.x1) / 2) * u, y + (m.base - q[1] - 0.5) * u - haut / 2, z, q[2] * u * 0.985, u * 0.985, o.p || Math.max(0.35, u * 3.4), o.c || C.or, o.l == null ? 0.12 : o.l, o.op); });
  };
  /* plusieurs lignes de mots */
  F.mots = function (l, o) { o = o || {}; var h = o.h || 1.8, g = o.g || h * 1.42, r = []; l.forEach(function (t, i) { r = r.concat(F.mot(t, Object.assign({}, o, { y: (o.y == null ? 3.5 : o.y) + ((l.length - 1) / 2 - i) * g }))); }); return r; };

  F.pion = function (x, z, e, c, l, o) { e = e || 1; var y = (o && o.y) || 0, t = (o && o.r) || null, r = [B(x, y + 0.12 * e, z, 0.72 * e, 0.24 * e, 0.72 * e, c, l), B(x, y + 0.55 * e, z, 0.36 * e, 0.7 * e, 0.36 * e, c, l), B(x, y + 1.06 * e, z, 0.48 * e, 0.44 * e, 0.48 * e, c, l)]; if (t) r = r.map(function (b, i) { var h = b.p[1] - y; return B(x + h * t, y + 0.25 * e, z, b.s[1], b.s[0], b.s[2], c, l); }); return r; };
  F.porte = function (x, z, ouv, c, lum, o) { o = o || {}; var h = o.h || 4.4, w = o.w || 2.8, e = 0.24, r = [B(x - w / 2, h / 2, z, e, h, 0.6, c || C.or, 0.06), B(x + w / 2, h / 2, z, e, h, 0.6, c || C.or, 0.06), B(x, h, z, w + e, e, 0.6, c || C.or, 0.06)], n = 9; for (var i = 0; i < n; i++) r.push(B(x, 0.24 + i * (h - 0.4) / n + (ouv ? h * 1.02 : 0), z, w * 0.93, (h - 0.4) / n * 0.86, ouv ? 0.05 : 0.2, lum && ouv ? c : C.n2, ouv ? 0.9 : 0.02)); if (ouv) for (i = 0; i < n; i++) { r[3 + i].p[1] = h + 0.12 + i * 0.035; r[3 + i].s[1] = 0.03; } return r; };
  F.sceau = function (x, y, z, e, c) { if (e >= 2) return F.anneau(44, 1.02 * e, { x: x, y: y, z: z, e: 0.13 * e, p: 0.5, c: C.or, l: 0.06, jeu: 1.05 }).concat(F.anneau(60, 0.88 * e, { x: x, y: y, z: z + 0.1, e: 0.05 * e, p: 0.2, c: C.or2, l: 0.9, tour: 0.25 }), F.anneau(60, 1.17 * e, { x: x, y: y, z: z - 0.1, e: 0.05 * e, p: 0.3, c: C.laiton, l: 0.05, jeu: 0.6 }), F.mot('TF', { x: x, y: y, z: z + 0.15, h: 0.78 * e, c: C.or2, l: 0.35, p: 0.6 })); return F.anneau(20, 0.85 * e, { x: x, y: y, z: z, e: 0.2 * e, p: 0.24, c: c || C.or2, l: 0.5, jeu: 1.02 }).concat([B(x, y, z, 0.82 * e, 0.82 * e, 0.3, c || C.or, 0.35, { r: [0, 0, PI / 4] }), B(x, y, z + 0.1, 0.5 * e, 0.5 * e, 0.3, C.or2, 0.9)]); };
  F.eau = function (o) { o = o || {}; var r = [], n = o.n || 17, m = o.m || 11, d = o.d || 0.95, y = o.y == null ? 2 : o.y; for (var i = 0; i < n; i++) for (var j = 0; j < m; j++) r.push(B((o.x || 0) + (i - (n - 1) / 2) * d, y, (o.z || 0) + (j - (m - 1) / 2) * d, d * 0.94, 0.12, d * 0.94, o.c || C.eau, o.l == null ? 0.16 : o.l, { vague: { a: o.a == null ? 0.16 : o.a, f: 1.4, ph: i * 0.62 + j * 0.44 } })); return r; };
})(window.TFI);
/* Trading Family · Défis et livrables en immersion
   3/5 · Le son : la musique de la semaine, et des effets fabriqués en direct (aucun fichier). */
(function (T) {
  'use strict';
  var A = null, sortie, bus, filtre, gMus, piste = null, bruit, S = T.Son = { actif: true, base: 'son/', volume: 0.34, pistes: null };
  try { S.actif = localStorage.getItem('tfi_son') !== '0'; } catch (e) {}
  if (window.TFI_PONT && window.TFI_PONT.prefs && 'son' in window.TFI_PONT.prefs) S.actif = !!window.TFI_PONT.prefs.son;
  function pret() { return A && A.state === 'running' && S.actif; }
  S.demarrer = function () {
    if (!A) {
      var K = window.AudioContext || window.webkitAudioContext; if (!K) return;
      try { A = new K(); } catch (e) { return; }
      sortie = A.createDynamicsCompressor(); sortie.threshold.value = -14; sortie.ratio.value = 5; sortie.connect(A.destination);
      bus = A.createGain(); bus.gain.value = 0.55; bus.connect(sortie);
      var rv = A.createConvolver(), L = A.sampleRate * 2.4 | 0, b = A.createBuffer(2, L, A.sampleRate), c, i, d; for (c = 0; c < 2; c++) { d = b.getChannelData(c); for (i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / L, 3.2); } rv.buffer = b;
      var gr = A.createGain(); gr.gain.value = 0.32; bus.connect(rv); rv.connect(gr); gr.connect(sortie);
      filtre = A.createBiquadFilter(); filtre.type = 'lowpass'; filtre.frequency.value = 19000; filtre.Q.value = 0.4; gMus = A.createGain(); gMus.gain.value = S.actif ? 1 : 0; filtre.connect(gMus); gMus.connect(sortie);
      bruit = A.createBuffer(1, A.sampleRate * 2, A.sampleRate); d = bruit.getChannelData(0); for (i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (A.state !== 'running') A.resume().catch(function () {});
    if (S.voulu) S.musique(S.voulu);
  };
  S.couper = function (on) { S.actif = on; try { localStorage.setItem('tfi_son', on ? '1' : '0'); } catch (e) {} if (S.retenir) S.retenir(on); if (A) gMus.gain.setTargetAtTime(on ? 1 : 0, A.currentTime, 0.25); if (on) S.demarrer(); };
  /* fondu enchaîné entre deux musiques */
  S.musique = function (nom) {
    S.voulu = nom; if (!A || (piste && piste.nom === nom)) return;
    var v = piste; if (v) { v.g.gain.setTargetAtTime(0, A.currentTime, 0.7); setTimeout(function () { try { v.a.pause(); v.a.src = ''; } catch (e) {} }, 3500); piste = null; }
    if (!nom) return;
    var a = new Audio(); a.loop = true; a.preload = 'auto'; var url = S.pistes ? S.pistes(nom) : S.base + nom; if (/^https?:/.test(url)) a.crossOrigin = 'anonymous'; a.src = url;
    var g = A.createGain(); g.gain.value = 0; try { A.createMediaElementSource(a).connect(g); } catch (e) { return; } g.connect(filtre);
    piste = { nom: nom, a: a, g: g }; g.gain.setTargetAtTime(S.volume, A.currentTime + 0.2, 1.4); var pl = a.play(); if (pl && pl.catch) pl.catch(function () { if (piste && piste.a === a) piste = null; });
  };
  /* la musique s'étouffe pendant les pauses et quand on écrit */
  S.etouffer = function (n) { if (A) { filtre.frequency.cancelScheduledValues(A.currentTime); filtre.frequency.setTargetAtTime(n === 2 ? 420 : n === 1 ? 2400 : 19000, A.currentTime, n ? 0.5 : 0.22); } };
  function note(f, t, d, v, type, glis) { var o = A.createOscillator(), g = A.createGain(), n = A.currentTime + t; o.type = type || 'sine'; o.frequency.setValueAtTime(f, n); if (glis) o.frequency.exponentialRampToValueAtTime(glis, n + d); g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(v, n + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, n + d); o.connect(g); g.connect(bus); o.start(n); o.stop(n + d + 0.05); }
  function souffle(t, d, v, f0, f1, q, type) { var s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(), n = A.currentTime + t; s.buffer = bruit; s.loop = true; f.type = type || 'bandpass'; f.Q.value = q || 0.9; f.frequency.setValueAtTime(f0, n); f.frequency.exponentialRampToValueAtTime(f1, n + d); g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(v, n + d * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, n + d); s.connect(f); f.connect(g); g.connect(bus); s.start(n, Math.random()); s.stop(n + d + 0.05); }
  var GAMME = [0, 2, 3, 7, 8, 12, 14, 15, 19, 20, 24], pas = 0, dernier = 0;
  S.tic = function () { if (!pret()) return; note(2600, 0, 0.03, 0.10, 'square'); note(5200, 0, 0.02, 0.04, 'square'); };
  S.touche = function () { if (!pret()) return; var n = A.currentTime; if (n - dernier < 0.045) return; dernier = n; note(1500 + Math.random() * 700, 0, 0.025, 0.035, 'triangle'); souffle(0, 0.03, 0.03, 4200, 2600, 1.2); };
  /* chaque réponse monte d'un cran dans la gamme : remplir devient une mélodie */
  S.choix = function () { if (!pret()) return; var f = 293.66 * Math.pow(2, GAMME[pas % GAMME.length] / 12); pas++; note(f, 0, 0.5, 0.20, 'triangle'); note(f * 2, 0.01, 0.7, 0.10); note(f * 3, 0.02, 0.35, 0.03); note(110, 0, 0.16, 0.22, 'sine', 60); };
  S.raz = function () { pas = 0; };
  S.vol = function (d) { if (!pret()) return; souffle(0, d || 1.1, 0.24, 240, 2100, 0.7); souffle(0.1, (d || 1.1) * 0.9, 0.10, 2600, 500, 0.9); };
  S.coup = function (f) { if (!pret()) return; f = f || 1; note(96, 0, 0.9, 0.62 * f, 'sine', 30); note(190, 0, 0.14, 0.3 * f, 'triangle', 60); souffle(0, 0.5, 0.26 * f, 1900, 120, 0.5, 'lowpass'); };
  S.verrou = function () { if (!pret()) return; [0, 0.075].forEach(function (t, i) { souffle(t, 0.07, 0.3, 3400 - i * 1300, 1200, 2.4); note(i ? 420 : 640, t, 0.1, 0.18, 'square', 180); }); note(74, 0.08, 0.8, 0.55, 'sine', 34); [587.3, 880, 1174.7].forEach(function (f, i) { note(f, 0.16 + i * 0.07, 1.2, 0.09); }); };
  S.rubis = function (n) { if (!pret()) return; var b = [523.25, 587.33, 698.46, 783.99, 1046.5][Math.min(4, n || 0)]; [1, 1.5, 2, 3].forEach(function (k, i) { note(b * k, i * 0.055, 1.6, 0.13 / (i + 1)); }); souffle(0, 0.8, 0.06, 5000, 9000, 1.2); };
  S.montee = function (d) { if (!pret()) return; souffle(0, d, 0.30, 180, 5200, 1.1); note(70, 0, d, 0.16, 'sawtooth', 280); };
  S.pause = function () { if (!pret()) return; note(220, 0, 2.8, 0.18); note(329.6, 0.05, 3, 0.10); note(55, 0, 2.4, 0.4); souffle(0, 1.6, 0.12, 1600, 160, 0.6); };
  S.phrase = function () { if (!pret()) return; note(440, 0, 1.3, 0.045); note(659.2, 0.04, 1.5, 0.03); };
  S.envoi = function () { if (!pret()) return; S.coup(1); [293.66, 440, 587.33, 698.46, 880, 1174.66].forEach(function (f, i) { note(f, 0.12 + i * 0.09, 2.2, 0.13, 'triangle'); }); souffle(0.1, 2, 0.24, 300, 7000, 0.7); };
  /* voix off des pauses : prête à recevoir les enregistrements */
  S.voix = function (url, fin) { if (!A || !url) return null; var a = new Audio(); if (/^https?:/.test(url)) a.crossOrigin = 'anonymous'; a.src = url; a.onended = fin; a.play().catch(function () { if (fin) fin(); }); return a; };
  document.addEventListener('visibilitychange', function () { if (!A) return; if (document.hidden) { if (piste) piste.a.pause(); } else if (piste) { A.resume(); piste.a.play().catch(function () {}); } });
})(window.TFI);
/* Trading Family · Défis et livrables en immersion
   4/5 · Les scènes : ce que tes réponses construisent, pour chaque défi et chaque livrable.
   scene(d, i, q) → { b: blocs, cam: cadrage, lab: étiquettes }   d : tes réponses · i : l'étape · q : la question en cours */
(function (T) {
  'use strict';
  var F = T.F, C = T.C, U = T.U, B = F.B, PI = Math.PI, TAU = PI * 2;
  function K() { return window.TFD_CORE; }
  function pl(v) { return K().plein(v); }
  function nb(v) { return K().num(v); }
  function lg(t) { return K().lignes(t); }
  function court(t, n) { t = String(t || '').trim(); n = n || 12; return (t.length > n ? t.slice(0, n - 1).trim() + '…' : t).toUpperCase(); }
  function rempli(o, ks) { return ks.filter(function (k) { return pl(o[k]); }).length; }
  function cat() { var r = []; for (var i = 0; i < arguments.length; i++) if (arguments[i]) r = r.concat(arguments[i]); return r; }
  function est(q, re) { return !!q.k && (q.ks || [q.k]).some(function (k) { return re.test(k); }); }
  var FACE = { a: 0.24, e: 0.12, r: 18.5, x: 0, y: 3.3, z: 0, f: 36 }, HAUT = { a: 0.3, e: 0.52, r: 20, x: 0, y: 1.2, z: 0, f: 36 };
  function cam(b, o) { var r = {}, k; for (k in b) r[k] = b[k]; for (k in o || {}) r[k] = o[k]; return r; }

  /* plaques qui se remplissent selon la longueur du texte écrit */
  function plaques(textes, vise, o) {
    o = o || {}; var n = textes.length, r = [], L = o.l || 3.1, g = o.g || 0.5, H = o.h || 4.2;
    textes.forEach(function (t, i) { var x = (i - (n - 1) / 2) * (L + g), li = Math.min(vise, lg(t)), act = o.act === i; r = r.concat(F.cadre(x, H / 2 + 0.5, 0, L, H, act ? C.or2 : C.laiton, act ? 1.1 : 0.06)); for (var j = 0; j < vise; j++) { var on = j < li, w = L * (0.62 + 0.26 * Math.abs(Math.sin(i * 3 + j * 2.1))); r.push(B(x - (L - w) / 2 + 0.2 * 0, 0.5 + H - (j + 0.75) * H / (vise + 0.5), 0.05, on ? w * 0.92 : 0.12, H / (vise + 0.5) * 0.42, 0.14, on ? C.or2 : C.n2, on ? 0.75 : 0)); } });
    return r;
  }
  /* bloc risque / rendement à l'échelle réelle */
  function rr(e, s, o, z) {
    e = nb(e); s = nb(s); o = nb(o); if (e == null || s == null || e === s) return null; var r = o == null ? 0 : Math.abs(o - e) / Math.abs(e - s), achat = s < e, u = Math.min(1.7, 5.6 / (1 + Math.max(1, Math.min(r, 6)))), y0 = achat ? 0.5 + u : 6.1 - u, sg = achat ? 1 : -1, ho = Math.min(r, 6) * u;
    var b = [B(1.6, y0 - sg * u / 2, z || 0, 6.4, u * 0.97, 0.42, C.r, 0.32), F.niveau(y0, { l: 13, x: 0.6 })]; if (r) b.push(B(1.6, y0 + sg * ho / 2, z || 0, 6.4, ho * 0.97, 0.42, C.v, 0.28));
    return { b: b, r: r, ye: y0, ys: y0 - sg * u, yo: y0 + sg * ho, achat: achat };
  }
  function marche(m, x, z, o) {
    o = o || {}; var ty = m.phase || m.tendance || (m.structure === 'Range' ? 'Range' : m.structure) || 'Range', n = o.n || 17, se = F.serie(n, ty, 4 + (o.g || 0) * 9), dx = o.dx || 0.6, y = 0.7, r = F.bougies(se, { x: x, z: z, y: y, dx: dx, e: o.e || 1 }), der = se[n - 1].c * (o.e || 1) + y, L = n * dx + 1.4;
    if (m.mm) { var dec = m.mm === 'Au-dessus' ? -0.95 : m.mm === 'En dessous' ? 0.95 : 0.05; r = r.concat(F.courbe(function (t) { var k = 0, s = 0, c = Math.floor(t * (n - 1)); for (var j = Math.max(0, c - 5); j <= Math.min(n - 1, c + 3); j++) { s += se[j].c; k++; } return [x + (t - 0.5) * (n - 1) * dx, y + (s / k) * (o.e || 1) + dec, z + 0.5]; }, 22, { c: C.bleu, lum: 1, e: 0.09 })); }
    if (pl(m.haut)) r.push(F.niveau(Math.min(7.2, der + 1.15), { x: x, z: z, l: L }));
    if (pl(m.bas)) r.push(F.niveau(Math.max(0.35, der - 1.35), { x: x, z: z, l: L, c: '#FF8A94' }));
    return { b: r, der: der, x1: x + (n - 1) / 2 * dx, L: L, se: se };
  }

  var S = T.SCENES = {};

  /* ================= SEMAINE 1 ================= */
  S['1-defi'] = {
    amb: { ciel: '#8a5316', poudre: '#ffd59a', faisceau: 0.55 }, mots: ['3 MARCHÉS', '5 SOIRS', 'TA LECTURE'], halte: { 2: 'Ton soir 1 est posé. La suite se joue demain soir, quand les marchés auront bougé.', 3: 'Soir 2, c’est fait. Reviens demain soir.', 4: 'Soir 3, c’est fait. Reviens demain soir.', 5: 'Soir 4, c’est fait. Le bilan, c’est demain.' },
    scene: function (d, i, q) {
      var b = [], lab = [], X = [-9.5, 0, 9.5], noms = ['INDICE', 'FOREX', 'CRYPTO'];
      if (i < 3) {
        var m = d.marches[i], M = marche(m, 0, 0, { n: 20, g: i }), c = cam(FACE, {});
        if (est(q, /\.actif$/)) return { b: cat(F.mot(court(m.actif || noms[i], 11), { y: 3.7, h: 2.5, max: 14, l: 0.2 }), F.anneau(48, 6.2, { plat: 1, y: 0.4, e: 0.08, h: 0.08, c: C.or2, l: 0.8, tour: 0.1 })), cam: cam(FACE, { r: 17, a: 0.12 }) };
        b = M.b;
        if (est(q, /\.haut$|\.bas$/)) { if (pl(m.haut)) lab.push({ p: [M.x1 + 1, Math.min(7.2, M.der + 1.15) + 0.25, 0], t: m.haut }); if (pl(m.bas)) lab.push({ p: [M.x1 + 1, Math.max(0.35, M.der - 1.35) - 0.35, 0], t: m.bas, c: 'r' }); c = cam(FACE, { x: 2, r: 15 }); }
        if (m.bougie && est(q, /\.bougie/)) { b = M.b.map(function (k) { return Object.assign({}, k, { l: 0.02, c: C.n2 }); }).concat(F.bougie(m.bougie, 0, 0.5, 4.5, 1.15)); c = cam(FACE, { r: 16, a: 0.5 }); }
        if (est(q, /\.si$|\.alors$|\.faux$/)) {
          var x0 = M.x1 + 0.5, y0 = M.der; b = M.b.concat(F.anneau(14, 0.55, { x: x0 + 1.2, y: y0 + 1, e: 0.16, c: C.or2, l: pl(m.si) ? 2 : 0.15 }));
          if (pl(m.si)) b = b.concat(F.pointille([x0, y0, 0], [x0 + 1, y0 + 0.8, 0], 6)); if (pl(m.alors)) b = b.concat(F.fleche([x0 + 1.6, y0 + 1.2, 0], [x0 + 5, y0 + 3.4, 0], C.v, 1.6)); if (pl(m.faux)) b = b.concat(F.fleche([x0 + 1.4, y0 + 0.5, 0], [x0 + 4.2, Math.max(0.5, y0 - 2.4), 0], C.r, 1.6), [F.niveau(Math.max(0.3, y0 - 1.6), { x: x0 + 2.6, l: 6, c: C.r })]);
          c = cam(FACE, { x: 4.2, r: 17.5, y: 4 });
        }
        return { b: b, cam: c, lab: lab };
      }
      if (i < 6) {
        var si = i - 3, act = est(q, /^soirs\.\d\.(\d)/) ? +/^soirs\.\d\.(\d)/.exec(q.k)[1] : 0;
        X.forEach(function (x, k) { var m = d.marches[k], s = d.soirs[si][k], st = s.statut, co = st === 'Confirmée' ? C.v : st === 'Invalidée' ? C.r : C.or2, M = marche(m, x * 0.92, -Math.abs(k - 1) * 0.6, { n: 12, g: k + si * 3, dx: 0.52, e: 0.82 }); b = b.concat(M.b); b = b.concat(F.anneau(18, 0.72, { x: x * 0.92, y: 6.6, z: -Math.abs(k - 1) * 0.6, e: 0.17, c: st ? co : C.n2, l: st ? 2.2 : 0.02 })); lab.push({ p: [x * 0.92, 7.75, 0], t: court(m.actif || noms[k], 10), f: k === act }); });
        for (var n = 0; n < 5; n++) b.push(B((n - 2) * 0.9, 0.12, 6.4, 0.6, 0.12, 0.6, n <= si + 1 ? C.or2 : C.n2, n <= si + 1 ? 1.4 : 0));
        return { b: b, lab: lab, cam: cam(FACE, { x: X[act] * 0.86, r: 16.5, a: 0.24 - (act - 1) * 0.16, y: 3.8 }) };
      }
      X.forEach(function (x, k) { var j = d.bilan.juste === String(k), f = d.bilan.fausse === String(k), h = j ? 6 : f ? 2 : 3.6; b = b.concat(F.anneau(16, 1.7, { x: x * 0.62, y: 0.2, plat: 1, e: 0.3, h: 0.3, c: C.laiton }), [B(x * 0.62, h / 2 + 0.3, 0, 1.9, h, 1.9, j ? C.v : f ? C.r : C.or, j || f ? 0.35 : 0.03)]); lab.push({ p: [x * 0.62, h + 1.1, 0], t: court(d.marches[k].actif || noms[k], 10) }); });
      return { b: b, lab: lab, cam: cam(FACE, { a: 0.42, e: 0.2, r: 19 }) };
    },
    pause: { avant: /marches\.0\.si$/, titre: 'Une hypothèse n’est pas une prédiction', phrases: [
      ['Tu vas écrire une hypothèse. Pas une prédiction.', function () { return { b: F.bougies(F.serie(22, 'Range', 8), { dx: 0.66, y: 1.2 }), cam: FACE }; }],
      ['Deux traders regardent le même graphique. Le premier écrit : « ça va monter ».', function () { return { b: cat(F.bougies(F.serie(16, 'Range', 8), { dx: 0.62, y: 1.2, x: -3 }), F.fleche([2.4, 3.4, 0], [7, 6.6, 0], C.v, 1.6, 0.3)), cam: cam(FACE, { x: 1.5 }) }; }],
      ['Le second écrit aussi où il se sera trompé.', function () { return { b: cat(F.bougies(F.serie(16, 'Range', 8), { dx: 0.62, y: 1.2, x: -3 }), F.fleche([2.4, 3.4, 0], [7, 6.6, 0], C.v, 1.6, 0.3), [F.niveau(1.6, { c: C.r, l: 15, x: 1 })]), cam: cam(FACE, { x: 1.5 }) }; }],
      ['Le prix repasse dessous. Le premier espère encore. Le second sait déjà.', function () { return { b: cat(F.bougies(F.serie(24, 'Echec', 5), { dx: 0.62, y: 0.4, x: 0 }), [F.niveau(1.7, { c: C.r, l: 17 })]), cam: cam(FACE, { x: 2 }), coup: 0.6 }; }],
      ['Une lecture qui ne peut jamais être fausse ne t’apprendra jamais rien.', function () { return { b: F.mots(['ET SI', 'J’AI TORT ?'], { h: 1.7, y: 3.7, max: 13 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }]] }
  };
  S['1-livrable'] = {
    amb: { ciel: '#8a5316', poudre: '#ffd59a', faisceau: 0.7 }, mots: ['1 GRAPHIQUE', '1 HISTOIRE', 'LA TIENNE'],
    scene: function (d, i, q) {
      var n = d.histo ? 34 : 18, se = F.serie(34, 'Cassure', 12).slice(34 - n), dx = 15 / n, b = F.bougies(se, { dx: dx, y: 0.6, e: 1 }), lab = [], c = cam(FACE, { r: 19 }), X = function (k) { return F.xDe(k, n, { dx: dx }); }, an = d.annot || {};
      if (i === 0) { if (est(q, /^actif$/)) return { b: F.mot(court(d.actif || 'TON ACTIF', 11), { y: 3.6, h: 2.5, max: 14, l: 0.2 }), cam: cam(FACE, { r: 17, a: 0.1 }) }; if (d.ut) lab.push({ p: [-7, 7, 0], t: d.ut }); return { b: b, lab: lab, cam: cam(FACE, { r: d.histo ? 19.5 : 16 }) }; }
      if (i === 1 || i === 3) {
        if (an.sup) [1.05, 1.7].forEach(function (y) { b.push(F.niveau(y, { l: 16.5, c: '#8FDCC9' })); }); if (an.res) [2.95, 6.2].forEach(function (y) { b.push(F.niveau(y, { l: 16.5, c: '#FF8A94' })); });
        if (an.mm) b = b.concat(F.courbe(function (t) { var k = Math.min(n - 1, Math.floor(t * n)), s = 0, m = 0; for (var j = Math.max(0, k - 8); j <= k; j++) { s += se[j].c; m++; } return [X(t * (n - 1)), 0.35 + s / m, 0.6]; }, 26, { c: C.bleu, lum: 1, e: 0.09 }));
        if (an.ligne) b.push(F.trait([X(n * 0.62), 1.6, 0.4], [X(n - 1) + 0.8, 5.4, 0.4], 0.1, C.or2, 1.6));
        if (an.structure) [[0.13, 'S1'], [0.3, 'C1'], [0.5, 'S2'], [0.63, 'C2'], [0.82, 'S3']].forEach(function (p) { var k = Math.floor(p[0] * n), y = p[1][0] === 'S' ? se[k].h + 1.15 : se[k].l + 0.05; lab.push({ p: [X(k), y, 0], t: p[1], c: p[1][0] === 'S' ? '' : 'v' }); b.push(B(X(k), y - (p[1][0] === 'S' ? 0.1 : -0.3), 0, 0.2, 0.2, 0.2, C.or2, 2)); });
        if (an.bougies) [0.2, 0.62, 0.9].forEach(function (p) { var k = Math.floor(p * n), m = (se[k].h + se[k].l) / 2 + 0.6; b = b.concat(F.cadre(X(k), m, 0.3, dx * 1.9, se[k].h - se[k].l + 0.7, C.or2, 1.8, 0.07)); });
        if (an.phase) lab.push({ p: [0, 7.6, 0], t: 'PHASE DE MARCHÉ' });
        if (i === 3) { var x = X(n - 1) + 0.6, y = se[n - 1].c + 0.6; if (pl(d.confirme)) b = b.concat(F.fleche([x, y, 0], [x + 3.4, y + 1.6, 0], C.v, 1.8, 0.24)); if (pl(d.invalide)) b = b.concat(F.fleche([x, y, 0], [x + 3, y - 3.2, 0], C.r, 1.8, 0.24)); if (pl(d.conclusion)) b = b.concat(F.anneau(26, 1.5, { x: x, y: y, z: 0.8, e: 0.13, c: C.or2, l: 2, tour: 0.4 })); c = cam(FACE, { x: 2.6, r: 19 }); }
        return { b: b, lab: lab, cam: c };
      }
      var t = ['contexte', 'structure', 'niveaux', 'signaux'], a = t.map(function (k) { return est(q, new RegExp('recit\\.' + k)); }).indexOf(true);
      return { b: plaques(t.map(function (k) { return d.recit[k]; }), 7, { act: a }), cam: cam(FACE, { x: a < 0 ? 0 : (a - 1.5) * 2, r: 17, a: 0.3 - a * 0.14 }) };
    },
    pause: { avant: /recit\.contexte$/, titre: 'Empiler, ou raconter', phrases: [
      ['Une moyenne mobile. Un support. Un marteau. Une ligne de tendance.', function () { var b = []; [0, 1, 2, 3].forEach(function (k) { b.push(B((k - 1.5) * 3.4, 1.2, 0, 2.2, 2.2, 2.2, C.or, 0.04)); }); return { b: b, cam: FACE }; }],
      ['Posés les uns sur les autres, ce sont des informations. Et une pile, ça tombe.', function () { var b = []; [0, 1, 2, 3].forEach(function (k) { b.push(B([0, 0.5, -0.6, 1.5][k], 1 + k * 1.75, 0, 2.2, 1.6, 2.2, C.or, 0.04, { r: [0, k * 0.4, k > 1 ? -0.12 * k : 0] })); }); return { b: b, cam: cam(FACE, { y: 4 }) }; }],
      ['Entre deux outils, pose-toi une seule question : « et donc ? »', function () { return { b: F.mot('ET DONC ?', { y: 3.6, h: 2.1, max: 13 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }],
      ['La tendance est haussière, et donc je cherche un creux. Le prix arrive sur un support, et donc j’attends un signal.', function () { var b = []; [0, 1, 2, 3].forEach(function (k) { var x = (k - 1.5) * 3.9; b.push(B(x, 1.4 + k * 0.9, 0, 1.6, 1.6, 1.6, C.or, 0.1)); if (k < 3) b = b.concat(F.fleche([x + 1.1, 1.6 + k * 0.9, 0], [x + 2.8, 2.1 + k * 0.9, 0], C.or2, 2, 0.14)); }); return { b: b, cam: FACE }; }],
      ['Là, tu n’empiles plus. Tu racontes.', function () { return { b: cat(F.bougies(F.serie(30, 'Cassure', 12), { dx: 0.5, y: 0.6 }), F.courbe(function (t) { return [(t - 0.5) * 16, 1 + t * t * 5, 1]; }, 30, { c: C.or2, lum: 1.6 })), cam: FACE }; }]] }
  };

  /* ================= SEMAINE 2 ================= */
  function lingots(pct, o) { var n = pct == null ? 0 : pct, pleins = Math.min(100, Math.floor(n + 1e-6)), reste = Math.min(100, Math.ceil(n - 1e-6)); return F.grille(100, 10, Object.assign({ d: 1.02, e: 0.84, h: 0.46, c: C.or, l: 0.04 }, o || {}), function (i) { var k = 99 - i; return k < pleins ? { c: C.r, l: n > 5 ? 0.3 : 1, y: 1.3 } : k < reste ? { c: C.r, l: 0.5, y: 0.7 * (n - pleins) + 0.2, h: 0.46 } : {}; }); }
  S['2-defi'] = {
    amb: { ciel: '#5b5f6b', poudre: '#ffe3b0', faisceau: 0.45, cielF: 0.3 }, mots: ['5 SITUATIONS', '4 QUESTIONS', 'AVANT LE CLIC'],
    scene: function (d, i, q) {
      if (i === 0) { var r = nb(d.risque); if (est(q, /^capital$|demo/) && !est(q, /risque/)) return { b: F.mot(court(d.capital, 9) + ' €', { y: 3.6, h: 2.4, max: 14 }), cam: cam(FACE, { r: 17 }) }; return { b: lingots(r), cam: cam(HAUT, { r: 17.5 }), lab: r == null ? [] : [{ p: [4.6, 2.6, 4.6], t: K().fr(r, 2) + ' % de ton capital', c: r > 1 ? 'r' : '' }] }; }
      var f = d.situations[i - 1], z = rr(f.entree, f.stop, f.objectif), b = [], lab = [];
      if (est(q, /\.actif$|\.date$|\.sens$/)) { b = F.mot(court(f.actif || 'SITUATION ' + i, 11), { y: 4.2, h: 2.1, max: 14 }); if (f.sens) b = b.concat(f.sens === 'Achat' ? F.fleche([-3, 0.8, 1], [3, 2.6, 1], C.v, 1.6, 0.3) : F.fleche([-3, 2.6, 1], [3, 0.8, 1], C.r, 1.6, 0.3)); return { b: b, cam: cam(FACE, { r: 17 }) }; }
      if (est(q, /decision|pourquoi/)) return { b: cat(F.porte(-2.6, 0, f.decision === 'prends', C.v), F.porte(2.6, 0, f.decision === 'laisse', C.or2)), cam: cam(FACE, { y: 2.6, r: 16 }), lab: [{ p: [-2.6, 5.3, 0], t: 'JE PRENDS' }, { p: [2.6, 5.3, 0], t: 'JE LAISSE PASSER' }] };
      if (est(q, /pasPrix|valPoint|unite|taille/)) { var c = null; try { var D = nb(f.entree), s = nb(f.stop); c = D != null && s != null ? Math.abs(D - s) : null; } catch (e) {} b = cat([B(-3.6, 0.9, 0, 6, 0.24, 0.8, C.or, 0.05, { r: [0, 0, pl(f.taille) ? 0 : 0.16] }), B(-3.6, 0.4, 0, 0.5, 0.9, 0.9, C.laiton, 0.03)], F.mot('TAILLE', { x: 3.2, y: 5.2, h: 1, max: 6 }), F.mot(pl(f.taille) ? court(f.taille, 7) : '?', { x: 3.2, y: 3, h: 2, max: 6, l: 0.4, c: C.or2 }), F.grille(9, 3, { x: -5.8, y: 1.1, d: 0.6, e: 0.5, c: C.r, l: 0.4 }), F.grille(9, 3, { x: -1.4, y: 1.1, d: 0.6, e: 0.5, c: C.or2, l: pl(f.taille) ? 0.8 : 0.05 })); return { b: b, cam: cam(FACE, { x: -0.6, r: 17 }), lab: [{ p: [-5.8, 2.5, 0], t: c == null ? 'STOP' : 'STOP À ' + K().fr(c, 4), c: 'r' }] }; }
      var se = F.serie(13, f.sens === 'Vente' ? 'Sommet' : 'Creux', 6 + i); b = F.bougies(se, { x: z ? -5.4 : 0, dx: 0.62, y: 0.7, e: 1.15 });
      if (z) { b = b.concat(z.b); lab.push({ p: [5.6, z.ys, 0], t: 'STOP ' + f.stop, c: 'r' }, { p: [7.6, z.ye + 0.3, 0], t: f.entree }); if (z.r) lab.push({ p: [5.9, z.yo, 0], t: 'OBJECTIF ' + f.objectif, c: 'v' }, { p: [1.6, (z.ye + z.yo) / 2, 0.6], t: 'RATIO ' + K().fr(z.r, 1), f: 1 }); }
      return { b: b, lab: lab, cam: cam(FACE, { r: 18, a: 0.3 }) };
    },
    pause: { avant: /situations\.0\.entree$/, titre: 'Une perte coûte plus cher qu’elle n’en a l’air', phrases: [
      ['Voici ton capital. Cent lingots.', function () { return { b: lingots(0), cam: HAUT }; }],
      ['Tu en perds dix. Pour revenir, il te faut gagner 11 %. Ça passe.', function () { return { b: lingots(10), cam: HAUT, lab: [{ p: [0, 4.9, -4.4], t: '−10 %  →  +11 %', f: 1 }] }; }],
      ['Tu en perds cinquante. Il te faut doubler ce qui reste.', function () { return { b: lingots(50), cam: HAUT, coup: 0.7, lab: [{ p: [0, 4.9, -4.4], t: '−50 %  →  +100 %', f: 1 }] }; }],
      ['Tu en perds quatre-vingts. Il te faut 400 %.', function () { return { b: lingots(80), cam: cam(HAUT, { e: 0.4 }), coup: 1, lab: [{ p: [0, 4.9, -4.4], t: '−80 %  →  +400 %', c: 'r', f: 1 }] }; }],
      ['À 1 % par trade, dix pertes d’affilée te coûtent moins de 10 %. À 10 % par trade, elles t’en prennent 65.', function () { return { b: cat(F.grille(100, 10, { x: -6, d: 0.86, e: 0.72, h: 0.4, c: C.or }, function (i) { return 99 - i < 10 ? { c: C.r, l: 0.35, y: 0.8 } : {}; }), F.grille(100, 10, { x: 6, d: 0.86, e: 0.72, h: 0.4, c: C.or }, function (i) { return 99 - i < 65 ? { c: C.r, l: 0.35, y: 0.8 } : {}; })), cam: cam(HAUT, { a: 0, r: 24 }), lab: [{ p: [-6, 3.4, -4], t: '1 % PAR TRADE' }, { p: [6, 3.4, -4], t: '10 % PAR TRADE', c: 'r' }] }; }],
      ['Ce n’est pas ton analyse qui te garde en vie. C’est ce calcul.', function () { return { b: F.mots(['LE CALCUL', 'D’ABORD'], { h: 1.8, y: 3.7, max: 13 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }]] }
  };
  S['2-livrable'] = {
    amb: { ciel: '#5b5f6b', poudre: '#ffe3b0', faisceau: 0.6, cielF: 0.3 }, mots: ['TES RÈGLES', 'TON CADRE', 'TON PLAN'],
    scene: function (d, i, q) {
      var et = window.TFD_FORMS['2-livrable'].etapes, b = [], k;
      if (i === 1) { var r = nb(d.risque), pj = nb(d.perteJour), ps = nb(d.perteSemaine); if (est(q, /perteJour|uniteLim/)) { b = lingots(r, { x: -1.5 }); if (pj != null) for (k = 0; k < 10; k++) b.push(B(5.2, 0.4, (k - 4.5) * 1.02, 0.25, 0.8 + pj * 0.35, 0.8, C.r, 0.7)); if (ps != null) for (k = 0; k < 10; k++) b.push(B(7, 0.4, (k - 4.5) * 1.02, 0.25, 0.8 + ps * 0.35, 0.8, C.braise, 0.7)); return { b: b, cam: cam(HAUT, { x: 1.5, r: 20, e: 0.4 }), lab: [].concat(pj != null ? [{ p: [5.2, 1.6 + pj * 0.2, 4], t: 'JOUR ' + d.perteJour + ' ' + d.uniteLim, c: 'r' }] : [], ps != null ? [{ p: [7, 1.6 + ps * 0.2, -4], t: 'SEMAINE ' + d.perteSemaine + ' ' + d.uniteLim }] : []) }; } return { b: lingots(r), cam: cam(HAUT, { r: 17.5 }), lab: r == null ? [] : [{ p: [4.6, 2.6, 4.6], t: K().fr(r, 2) + ' %', c: r > 1 ? 'r' : '' }] }; }
      if (i === 2) { var e = d.exemple, z = rr(e.entree, e.stop, null); b = F.bougies(F.serie(15, 'Creux', 9), { x: z ? -5 : 0, dx: 0.54, y: 0.5, e: 1.1 }); if (z) b = b.concat(z.b); if (d.jamaisElargir) for (k = 0; k < 9; k++) b.push(B(-2 + k * 0.95, 0.35, 1.6, 0.22, 0.7 + (k % 2) * 0.2, 0.22, C.or2, 1.2)); return { b: b, cam: cam(FACE, { r: 18 }), lab: z ? [{ p: [6, z.ys, 0], t: 'STOP ' + e.stop, c: 'r' }, { p: [6, z.ye, 0], t: 'ENTRÉE ' + e.entree }] : [] }; }
      if (i === 3) { var ra = nb(d.ratioMin); b = [B(-2.2, 0.9, 0, 2.6, 1.8, 2.6, C.r, 0.25)]; for (k = 0; k < Math.min(6, Math.floor(ra || 0)); k++) b.push(B(2.2, 0.9 + k * 1.86, 0, 2.6, 1.78, 2.6, C.v, 0.2)); return { b: b, cam: cam(FACE, { y: 3.4, r: 18 }), lab: ra ? [{ p: [0, 1, 1.6], t: 'RATIO ' + K().fr(ra, 1), f: 1 }] : [] }; }
      if (i === 5) return coffre(6, d, et, 1);
      return coffre(i, d, et, 0);
    },
    pause: { avant: /exemple\.pasPrix$|exemple\.actif$/, titre: 'Le stop d’abord, la taille ensuite', phrases: [
      ['Ton risque en euros, c’est une surface : la distance du stop, multipliée par ta taille.', function () { return { b: [B(0, 2.6, 0, 6, 3, 0.7, C.r, 0.25)], cam: FACE, lab: [{ p: [-4.4, 2.6, 0], t: 'DISTANCE' }, { p: [0, 0.7, 0], t: 'TAILLE' }] }; }],
      ['Le graphique demande un stop deux fois plus loin ?', function () { return { b: [B(0, 3.6, 0, 6, 6, 0.7, C.r, 0.5)], cam: FACE, coup: 0.5, lab: [{ p: [-4.6, 3.6, 0], t: 'DISTANCE × 2' }] }; }],
      ['Tu divises ta taille par deux. La surface ne change pas. Ton risque non plus.', function () { return { b: [B(0, 3.6, 0, 3, 6, 0.7, C.or, 0.12)], cam: FACE, lab: [{ p: [-3.4, 3.6, 0], t: 'DISTANCE × 2' }, { p: [0, 0.2, 0.6], t: 'TAILLE ÷ 2' }] }; }],
      ['L’erreur classique, c’est l’inverse : choisir sa taille, puis serrer le stop pour que ça rentre.', function () { return { b: cat(F.bougies(F.serie(20, 'Range', 5), { dx: 0.6, y: 1.2 }), [B(2, 2.6, 0.4, 10, 0.5, 0.6, C.r, 0.7)]), cam: FACE }; }],
      ['Le stop se pose là où ton idée devient fausse. La taille s’adapte. Toujours dans cet ordre.', function () { return { b: F.mots(['1. LE STOP', '2. LA TAILLE'], { h: 1.6, y: 3.7, max: 13 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }]] }
  };
  function coffre(i, d, et, ferme) {
    var b = [], n = et.length, k; for (k = 0; k < n; k++) { var x = 0; try { x = et[k].fait(d); } catch (e) {} var y = 0.6 + k * 1.02, on = x > 0.99, act = k === i; b.push(B(0, y, act ? 0.9 : 0, 6.4, 0.86, 3.2, on ? C.or : x > 0 ? C.laiton : C.n2, on ? 0.12 : 0.02)); b.push(B(-3.2 + 6.4 * x / 2 + 0.02, y, (act ? 0.9 : 0) + 1.64, Math.max(0.02, 6.2 * x), 0.12, 0.1, C.or2, 1.8)); }
    b = b.concat(F.cadre(0, n * 0.51 + 0.35, -0.2, 7.4, n * 1.02 + 0.7, C.or, 0.05, 0.4)); if (ferme) b = b.concat(F.anneau(26, 1.3, { y: n * 0.51 + 0.3, z: 2.4, e: 0.28, c: C.or2, l: 0.6, tour: 0.3 }), F.sceau(0, n * 0.51 + 0.3, 2.4, 0.8));
    return { b: b, cam: cam(FACE, { a: 0.42, r: 18, y: 3.1 }) };
  }

  /* ================= SEMAINE 3 ================= */
  var CASES = { bonne: [-2.6, -2.6, C.v], assumee: [2.6, -2.6, C.or], trompeur: [-2.6, 2.6, C.braise], mauvaise: [2.6, 2.6, C.r] };
  function matrice(liste, act) {
    var b = [], n = { bonne: 0, assumee: 0, trompeur: 0, mauvaise: 0 }; Object.keys(CASES).forEach(function (k) { var c = CASES[k]; b.push(B(c[0], 0.2, c[1], 4.9, 0.4, 4.9, k === act ? c[2] : C.n2, k === act ? 0.7 : 0.03)); });
    liste.forEach(function (x, i) { if (!x.cas) return; var c = CASES[x.cas], j = n[x.cas]++; b.push(B(c[0] + (j % 3 - 1) * 1.3, 0.95 + Math.floor(j / 6) * 1.1, c[1] + (Math.floor(j / 3) % 2 - 0.5) * 1.5, 1, 1, 1, c[2], 0.5, { reb: 1 })); }); return b;
  }
  var LABM = [{ p: [-2.6, 0.6, -5.6], t: 'BONNE DÉCISION', c: 'v' }, { p: [2.6, 0.6, -5.6], t: 'PERTE ASSUMÉE' }, { p: [-2.6, 0.6, 5.7], t: 'SUCCÈS TROMPEUR' }, { p: [2.6, 0.6, 5.7], t: 'MAUVAISE DÉCISION', c: 'r' }];
  S['3-defi'] = {
    amb: { ciel: '#2c5f86', poudre: '#d7ecff', faisceau: 0.55 }, mots: ['LE PROCESSUS', 'PAS LE GAIN'],
    scene: function (d, i, q) {
      if (i === 0) return { b: cat([B(-3, 2.6, 0, 3.4, 5.2, 0.8, C.or, d.fiche ? 0.25 : 0.05), B(3, 2.6, 0, 3.4, 5.2, 0.8, C.or, d.fiche ? 0.25 : 0.05)], F.mot('AVANT', { x: -3, y: 2.7, z: 0.7, h: 0.8, max: 2.8, c: C.or2, l: 1 }), F.mot('APRÈS', { x: 3, y: 2.7, z: 0.7, h: 0.8, max: 2.8, c: C.or2, l: 1 })), cam: cam(FACE, { y: 2.8, r: 16 }) };
      if (i === 1) { var x = d.decisions[Math.min(q.tab.dec || 0, d.decisions.length - 1)] || {}; if (est(q, /\.cas$|\.q2$|\.issue$/)) return { b: matrice(d.decisions, x.cas), cam: cam(HAUT, { r: 18, e: 0.62, a: 0.2 }), lab: LABM }; if (est(q, /\.entree$|\.avant$/)) { var z = rr(x.entree, x.stop, x.objectif); return { b: cat(F.bougies(F.serie(14, 'Cassure', 7), { x: z ? -5 : 0, dx: 0.54, y: 0.5 }), z && z.b), cam: FACE, lab: z && z.r ? [{ p: [1.6, (z.ye + z.yo) / 2, 0.6], t: 'RATIO ' + K().fr(z.r, 1), f: 1 }] : [] }; } if (est(q, /\.q1$/)) return { b: F.porte(0, 0, x.q1 === 'oui', x.q1 === 'non' ? C.r : C.v, 1, { w: 4 }), cam: cam(FACE, { y: 2.6, r: 15 }) }; return { b: cat(F.mot(court(x.actif || 'N° ' + ((q.tab.dec || 0) + 1), 10), { y: 4, h: 2, max: 13 }), d.decisions.map(function (y, j) { return B((j - (d.decisions.length - 1) / 2) * 1.15, 0.5, 2, 0.8, 0.8, 0.8, y.cas ? CASES[y.cas][2] : C.n2, y.cas ? 0.6 : 0); })), cam: cam(FACE, { r: 16 }) }; }
      if (i === 2) { var b = [], ks = Object.keys(d.seances || {}), n = Math.max(3, ks.length); for (var k = 0; k < Math.min(n, 6); k++) { var s = d.seances[ks[k]] || {}, X = (k - (Math.min(n, 6) - 1) / 2) * 3.3; b = b.concat(F.porte(X, 0, s.ferme === 'non', C.r, 1, { h: 3.6, w: 2.4 })); if (s.ferme === 'oui') b.push(B(X, 1.8, 0.5, 0.6, 0.6, 0.3, C.v, 2, { r: [0, 0, PI / 4] })); } return { b: b, cam: cam(FACE, { y: 2.2, r: 17 }) }; }
      return { b: matrice(d.decisions), cam: cam(HAUT, { r: 19, e: 0.95, a: 0 }), lab: LABM };
    },
    pause: { avant: /decisions\.0\.q1$/, titre: 'Une bonne décision peut perdre', phrases: [
      ['Imagine une méthode qui gagne 55 fois sur 100. C’est déjà solide.', function () { return { b: F.grille(100, 10, { d: 1, e: 0.8, h: 0.5, c: C.n2 }, function (i) { return ((i * 37) % 100) < 55 ? { c: C.v, l: 0.25 } : { c: C.n2 }; }), cam: HAUT }; }],
      ['Elle perd quand même 45 fois. Avec le plan parfaitement respecté.', function () { return { b: F.grille(100, 10, { d: 1, e: 0.8, h: 0.5 }, function (i) { return ((i * 37) % 100) < 55 ? { c: C.n2 } : { c: C.r, l: 0.7, y: 0.6 }; }), cam: HAUT, coup: 0.4 }; }],
      ['Sur un seul trade, le résultat ne te dit donc presque rien.', function () { return { b: [B(0, 1.6, 0, 2.2, 2.2, 2.2, C.or, 0.1, { r: [0, 0.6, 0] })], cam: cam(FACE, { r: 13, y: 1.8 }) }; }],
      ['Ce qui te dit quelque chose, c’est la case où tu tombes, semaine après semaine.', function () { var l = []; for (var i = 0; i < 14; i++) l.push({ cas: ['bonne', 'assumee', 'bonne', 'trompeur', 'bonne', 'assumee', 'mauvaise'][i % 7] }); return { b: matrice(l), cam: cam(HAUT, { r: 19, e: 0.7 }), lab: LABM }; }],
      ['Une perte assumée fait partie du métier. Un succès trompeur, lui, prépare la prochaine grosse perte.', function () { return { b: matrice([{ cas: 'trompeur' }], 'trompeur'), cam: cam(HAUT, { r: 15, x: -2, z: 2 }), lab: [LABM[2]], coup: 0.5 }; }]] }
  };
  S['3-livrable'] = {
    amb: { ciel: '#2c5f86', poudre: '#e8f6ff', faisceau: 0.75, chute: 0.25, taille: 1.4 }, mots: ['5 TRADES', 'À FROID'],
    scene: function (d, i, q) {
      var b = [], k;
      if (i === 0) { var a = q.tab.t || 0; d.trades.forEach(function (t, j) { var n = rempli(t, ['actif', 'args', 'stopObj', 'cas', 'note']) + (t.erreurs.length ? 1 : 0), x = (j - 2) * 3.1, act = j === a, co = t.cas ? CASES[t.cas][2] : C.glace; b.push(B(x, 0.35, act ? 1 : 0, 2.3, 0.5, 2.3, C.laiton, 0.03)); for (k = 0; k < 6; k++) b.push(B(x, 0.95 + k * 0.62, act ? 1 : 0, 2, 0.54, 2, k < n ? co : C.n2, k < n ? (act ? 0.55 : 0.2) : 0.01)); t.erreurs.slice(0, 5).forEach(function (e, m) { if (e !== 'Aucune erreur') b.push(B(x + (m % 2 ? 0.75 : -0.75), 1.2 + m * 0.6, (act ? 1 : 0) + 1.06, 0.7, 0.09, 0.1, C.r, 2, { r: [0, 0, m % 2 ? 0.9 : -0.8] })); }); }); return { b: b, cam: cam(FACE, { x: (a - 2) * 2.3, r: 16, y: 2.6, a: 0.3 - (a - 2) * 0.12 }), lab: d.trades.map(function (t, j) { return { p: [(j - 2) * 3.1, 5.4, 0], t: court(t.actif || 'TRADE ' + (j + 1), 8), f: j === a }; }) }; }
      if (i === 1) { var ai = q.tab.a || 0; d.autos.forEach(function (o, j) { var x = (j - 1) * 5.2, act = j === ai; [['decl', C.r], ['routine', C.or2], ['recomp', C.v]].forEach(function (p, m) { b = b.concat(F.anneau(11, 2, { x: x, y: 3, z: act ? 1 : -0.6, de: m * TAU / 3 + 0.1, a: (m + 1) * TAU / 3 - 0.1, e: 0.42, p: 0.6, c: pl(o[p[0]]) ? p[1] : C.n2, l: pl(o[p[0]]) ? (act ? 0.9 : 0.3) : 0.02, tour: act ? 0.25 : 0.05 })); }); }); return { b: b, cam: cam(FACE, { x: (ai - 1) * 3.6, r: 15.5 }), lab: d.autos.map(function (o, j) { return { p: [(j - 1) * 5.2, 6, 0], t: o.nom ? court(o.nom === 'Autre' ? o.autre || 'AUTRE' : o.nom, 20) : 'AUTOMATISME ' + (j + 1), f: j === ai }; }) }; }
      return { b: cat(d.regles.map(function (r, j) { return B((j - 0.5) * 5, pl(r) ? 2.6 : 0.5, 0, 2.6, pl(r) ? 5.2 : 1, 2.6, pl(r) ? C.or : C.n2, pl(r) ? 0.12 : 0.01); }), [B(0, 5.6, 0, 9, 0.7, 3, d.regles.every(pl) ? C.or2 : C.n2, d.regles.every(pl) ? 0.35 : 0.01)]), cam: cam(FACE, { y: 2.8 }) };
    },
    pause: { avant: /autos\.0\.decl$/, titre: 'On n’efface pas une habitude', phrases: [
      ['Une habitude, c’est une boucle. Un déclencheur.', function () { return { b: F.anneau(12, 2.8, { y: 3.4, de: 0, a: TAU / 3 - 0.12, e: 0.55, c: C.r, l: 0.9 }), cam: FACE, lab: [{ p: [3.6, 5.6, 0], t: 'DÉCLENCHEUR', c: 'r' }] }; }],
      ['Une routine, qui part toute seule. Et une récompense, même minuscule : le soulagement.', function () { return { b: cat(F.anneau(12, 2.8, { y: 3.4, de: 0, a: TAU / 3 - 0.12, e: 0.55, c: C.r, l: 0.5 }), F.anneau(12, 2.8, { y: 3.4, de: TAU / 3, a: 2 * TAU / 3 - 0.12, e: 0.55, c: C.braise, l: 0.9 }), F.anneau(12, 2.8, { y: 3.4, de: 2 * TAU / 3, a: TAU - 0.12, e: 0.55, c: C.or2, l: 0.9 })), cam: FACE, lab: [{ p: [3.6, 5.6, 0], t: 'DÉCLENCHEUR', c: 'r' }, { p: [0, 0.2, 1], t: 'ROUTINE' }, { p: [-3.8, 5.6, 0], t: 'RÉCOMPENSE' }] }; }],
      ['Le déclencheur reviendra : une perte, un graphique qui part sans toi. Tu ne le contrôles pas.', function () { return { b: cat(F.bougies(F.serie(24, 'Hausse', 3), { dx: 0.6, y: 0.8 }), F.anneau(20, 1.4, { x: 6.4, y: 5.4, z: 1, e: 0.16, c: C.r, l: 2, tour: 0.6 })), cam: FACE }; }],
      ['Ce que tu contrôles, c’est le milieu. Même déclencheur, même récompense, une autre routine.', function () { return { b: cat(F.anneau(12, 2.8, { y: 3.4, de: 0, a: TAU / 3 - 0.12, e: 0.5, c: C.n2 }), F.anneau(12, 2.8, { y: 3.4, z: 0.8, de: TAU / 3, a: 2 * TAU / 3 - 0.12, e: 0.7, c: C.v, l: 1.3 }), F.anneau(12, 2.8, { y: 3.4, de: 2 * TAU / 3, a: TAU - 0.12, e: 0.5, c: C.n2 })), cam: FACE, coup: 0.4, lab: [{ p: [0, 0.2, 1.4], t: 'TA NOUVELLE ROUTINE', c: 'v', f: 1 }] }; }],
      ['Écris-la assez précise pour la faire sans réfléchir.', function () { return { b: F.mots(['QUAND…', 'ALORS JE…'], { h: 1.6, y: 3.7, max: 13 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }]] }
  };

  /* ================= SEMAINE 4 ================= */
  S['4-defi'] = {
    amb: { ciel: '#b0541c', poudre: '#ffd0a0', faisceau: 0.35, cielF: 0.42 }, mots: ['5 JOURS', '2 REPÈRES', 'ZÉRO TRADE'], halte: { 1: 'Lundi, c’est fait. La suite demain, après l’ouverture.', 2: 'Mardi, c’est fait. Reviens demain.', 3: 'Mercredi, c’est fait. Reviens demain.', 4: 'Jeudi, c’est fait. Plus qu’un jour.' },
    scene: function (d, i, q) {
      var b = [], lab = [], k;
      if (i === 0) return { b: cat(F.mot(court(d.indice || 'TON INDICE', 11), { y: 4.6, h: 1.9, max: 13 }), F.bougies(F.serie(24, 'Range', 9), { dx: 0.6, y: 0.2, e: 0.55 }), d.sessionOk ? [B(-4.4, 1.4, 0, 4.6, 2.6, 1.2, '#8FDCC9', 0.35)].map(function (x) { x.s[2] = 0.05; x.p[2] = -0.8; return x; }) : null), cam: FACE };
      if (i === 6) { for (k = 0; k < 5; k++) { var j = d.jours[k], v = 0; try { v = window.TFD_FORMS['4-defi'].etapes[k + 1].fait(d); } catch (e) {} b.push(B((k - 2) * 2.7, 0.3 + v * 2.2, 0, 1.9, 0.6 + v * 4.4, 1.9, C.or, 0.05 + v * 0.1)); lab.push({ p: [(k - 2) * 2.7, 1.4 + v * 4.6, 0], t: ['LUN', 'MAR', 'MER', 'JEU', 'VEN'][k] }); } return { b: b, lab: lab, cam: cam(FACE, { a: 0.4 }) }; }
      var J = d.jours[i - 1], an = J.annonces[0] || {};
      if (est(q, /\.check\.|\.signal$/)) { var ks = ['meche', 'cloture', 'confirm', 'stop', 'obj'], n = ks.filter(function (x) { return J.check[x]; }).length; ks.forEach(function (x, m) { b = b.concat(F.anneau(16, 0.82, { x: (m - 2) * 2.5, y: 5.6, e: 0.2, c: J.check[x] ? C.v : C.n2, l: J.check[x] ? 1.8 : 0.02 })); if (J.check[x]) b.push(B((m - 2) * 2.5, 5.6, 0, 0.7, 0.7, 0.4, C.v, 1.4, { r: [0, 0, PI / 4] })); }); b = b.concat(F.anneau(18, 1.2, { y: 2.9 + (n === 5 ? 0.7 : 0), de: -PI / 2, a: PI / 2, e: 0.34, c: C.or, l: 0.1 }), [B(0, 1.7, 0, 3.4, 2.4, 1.4, n === 5 ? C.or2 : C.or, n === 5 ? 0.6 : 0.04)]); return { b: b, cam: cam(FACE, { y: 3.4, r: 17 }) }; }
      if (est(q, /\.haut$|\.bas$|\.tendance$/)) { b = F.bougies(F.serie(24, J.tendance || 'Range', 3 + i), { dx: 0.62, y: 0.7, e: 0.95 }); if (pl(J.haut)) { b.push(F.niveau(4.7, { l: 16 })); lab.push({ p: [7.6, 5, 0], t: 'HAUT ' + J.haut }); } if (pl(J.bas)) { b.push(F.niveau(1.1, { l: 16, c: '#FF8A94' })); lab.push({ p: [7.6, 0.8, 0], t: 'BAS ' + J.bas, c: 'r' }); } return { b: b, lab: lab, cam: FACE }; }
      if (J.aucune) return { b: F.mots(['JOUR', 'SANS ANNONCE'], { h: 1.5, y: 3.6, max: 13 }), cam: cam(FACE, { r: 16 }) };
      var ca = nb(String(an.conso).replace('%', '')), va = nb(String(an.actuel).replace('%', '')), mx = Math.max(Math.abs(ca || 1), Math.abs(va || 1), 0.0001);
      if (est(q, /\.heure$|\.nom$|\.conso$|\.devise$|\.date$|aucune/)) { b = F.mot(court(an.heure || '14:30', 6), { y: 4.4, h: 2.2, max: 12, l: 0.25 }); for (k = 0; k < 3; k++) b = b.concat(F.anneau(8, 0.42, { x: (k - 1) * 1.7, y: 1.6, z: 1, e: 0.34, c: C.or2, l: 1.4, tour: 0.5 })); if (an.devise) lab.push({ p: [0, 6.6, 0], t: an.devise + (an.nom ? ' · ' + court(an.nom, 22) : '') }); return { b: b, lab: lab, cam: cam(FACE, { r: 16, y: 3.2 }) }; }
      b = [B(-5, 0.3 + 2 * Math.abs(ca || 1) / mx, 0, 2, 0.4 + 4 * Math.abs(ca || 1) / mx, 2, C.or, 0.06)]; if (va != null) b.push(B(-2, 0.3 + 2 * Math.abs(va) / mx, 0, 2, 0.4 + 4 * Math.abs(va) / mx, 2, an.verdict === 'Signal' ? C.v : an.verdict === 'Bruit' ? C.n2 : C.or2, an.verdict === 'Signal' ? 0.6 : 0.2)); lab.push({ p: [-5, 5.6, 0], t: 'ATTENDU ' + (an.conso || '?') }); if (va != null) lab.push({ p: [-2, 5.6, 0], t: 'PUBLIÉ ' + an.actuel, f: 1 });
      b = b.concat(F.courbe(function (t) { var y = an.r30 || an.r2h ? (t < 0.3 ? 0 : (an.r30 === 'Hausse' ? 1 : an.r30 === 'Baisse' ? -1 : 0) * U.doux((t - 0.3) / 0.25) * 1.5 + (an.r2h ? ((an.r2h === 'Hausse' ? 1.6 : an.r2h === 'Baisse' ? -1.6 : 0) - (an.r30 === 'Hausse' ? 1.5 : an.r30 === 'Baisse' ? -1.5 : 0)) * U.doux((t - 0.6) / 0.35) : 0)) : 0; return [0.6 + t * 8, 3 + y + Math.sin(t * 60) * (t > 0.28 && t < 0.4 ? 0.5 : 0.07), 0]; }, 44, { c: C.or2, lum: 1.3, e: 0.12 }));
      return { b: b, lab: lab, cam: cam(FACE, { r: 18.5 }) };
    },
    pause: { avant: /jours\.0\.annonces\.0\.r30$/, titre: 'Le chiffre ne compte pas. L’écart, si.', phrases: [
      ['Avant une annonce, le marché a déjà une idée du chiffre : le consensus.', function () { return { b: [B(-2.4, 2.4, 0, 2.4, 4.4, 2.4, C.or, 0.08)], cam: FACE, lab: [{ p: [-2.4, 5.4, 0], t: 'ATTENDU' }] }; }],
      ['Une bonne partie de cette idée est déjà dans le prix.', function () { return { b: cat([B(-5.4, 2.4, 0, 2.2, 4.4, 2.2, C.or, 0.08)], F.bougies(F.serie(16, 'Hausse', 2), { x: 2.4, dx: 0.6, y: 0.6, e: 0.9 })), cam: FACE, lab: [{ p: [-5.4, 5.4, 0], t: 'ATTENDU' }] }; }],
      ['Le chiffre sort. Bon, mais exactement comme prévu : le marché peut très bien ne rien faire, ou même baisser.', function () { return { b: cat([B(-6, 2.4, 0, 2, 4.4, 2, C.or, 0.08), B(-3.4, 2.4, 0, 2, 4.4, 2, C.or2, 0.4)], F.bougies(F.serie(16, 'Distribution', 2), { x: 3.4, dx: 0.6, y: 0.6, e: 0.9 })), cam: FACE, lab: [{ p: [-6, 5.4, 0], t: 'ATTENDU' }, { p: [-3.4, 5.4, 0], t: 'PUBLIÉ', f: 1 }] }; }],
      ['Ce qui bouge le prix, c’est la surprise : l’écart entre l’attendu et le publié.', function () { return { b: cat([B(-6, 2.4, 0, 2, 4.4, 2, C.or, 0.08), B(-3.4, 2.4, 0, 2, 4.4, 2, C.or2, 0.1), B(-3.4, 5.6, 0, 2, 1.9, 2, C.r, 1.3)], F.bougies(F.serie(16, 'Cassure', 6), { x: 3.4, dx: 0.6, y: 0.6, e: 0.95 })), cam: FACE, coup: 0.8, lab: [{ p: [-3.4, 7.2, 0], t: 'LA SURPRISE', c: 'r', f: 1 }] }; }],
      ['Alors cette semaine, note l’écart. Puis regarde ce que le prix en a fait.', function () { return { b: F.mot('L’ÉCART', { y: 3.7, h: 2.2, max: 13 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }]] }
  };
  S['4-livrable'] = {
    amb: { ciel: '#b0541c', poudre: '#ffd0a0', faisceau: 0.45, cielF: 0.42 }, mots: ['24 HEURES', 'LESQUELLES', 'SONT À TOI ?'],
    scene: function (d, i, q) {
      var on = (d.heures || []).map(Number), SE = [['Asie', 1, 9, '#8FDCC9'], ['Londres', 9, 17.5, C.or2], ['New York', 15.5, 22, '#FF9AA2']], b = F.anneau(24, 4.3, { y: 4.6, e: 0.95, p: 0.7, jeu: 0.9 }, function (k) { var a = on.indexOf(k) >= 0; return { c: a ? C.or2 : C.n2, l: a ? 1.1 : 0.02, dr: a ? 0.25 : 0 }; }), lab = [0, 6, 12, 18].map(function (h) { var a = h / 24 * TAU; return { p: [Math.sin(a) * 5.75, 4.6 + Math.cos(a) * 5.5, 0], t: h + ' H' }; });
      if (i === 0) return { b: b, lab: lab, cam: cam(FACE, { y: 4.6, r: 18, a: 0.2, e: 0.04 }) };
      if (i === 2) { SE.forEach(function (s, k) { var a = (d.sessions || []).indexOf(s[0]) >= 0; b = b.concat(F.anneau(Math.round((s[2] - s[1]) * 1.6), 5.6 + k * 0.42, { y: 4.6, de: s[1] / 24 * TAU, a: s[2] / 24 * TAU, e: 0.26, p: 0.3, c: a ? s[3] : C.n2, l: a ? 1.2 : 0.02, jeu: 1 })); }); var mt = nb(d.maxTrades); if (mt) for (var k = 0; k < Math.min(mt, 6); k++) b.push(B((k - (Math.min(mt, 6) - 1) / 2) * 1, 4.6, 0.2, 0.7, 1.6, 0.7, C.v, 0.5)); return { b: b, cam: cam(FACE, { y: 4.6, r: 20, e: 0.04 }) }; }
      if (i === 3) { var av = (nb(d.actu.avant) || 0) / 60 * 6, ap = (nb(d.actu.apres) || 0) / 60 * 6; return { b: cat(F.anneau(10, 0.7, { y: 3, e: 0.6, c: C.r, l: 1.8, tour: 0.7 }), [B(-0.9 - av / 2, 1.4, 0, Math.max(0.05, av), 2.4, 1, C.or, 0.3), B(0.9 + ap / 2, 1.4, 0, Math.max(0.05, ap), 2.4, 1, C.or, 0.3), B(0, 0.1, 0, 16, 0.1, 0.5, C.or2, 0.6)], F.bougies(F.serie(9, 'Range', 3), { x: -6.6 - 0, dx: 0.5, y: 0.6, e: 0.6 })), cam: cam(FACE, { y: 2.8, r: 17 }), lab: [{ p: [-0.9 - av / 2, 3, 0], t: '−' + (d.actu.avant || 0) + ' MIN' }, { p: [0.9 + ap / 2, 3, 0], t: '+' + (d.actu.apres || 0) + ' MIN' }] }; }
      if (i === 1) { var n = d.style === 'Day trading' ? 34 : d.style === 'Swing' ? 9 : 18; return { b: F.bougies(F.serie(n, 'Hausse', 5), { dx: 14 / n, y: 0.8 }), cam: FACE }; }
      return { b: b.concat(F.sceau(0, 4.6, 0.3, 1.2, lg(d.plan12) >= 3 ? C.or2 : C.n2)), cam: cam(FACE, { y: 4.6, r: 18, e: 0.04 }) };
    },
    pause: { avant: /actu\.avant$/, titre: 'Ce qui se passe vraiment à 14 h 30', phrases: [
      ['Au calme, l’écart entre le prix d’achat et le prix de vente est mince. Tu ne le vois même pas.', function () { return { b: cat([F.niveau(3.6, { l: 16, c: C.v }), F.niveau(3.2, { l: 16, c: C.r })]), cam: FACE, lab: [{ p: [6.4, 4.3, 0], t: 'ACHAT', c: 'v' }, { p: [6.4, 2.6, 0], t: 'VENTE', c: 'r' }] }; }],
      ['L’annonce tombe. Pendant quelques secondes, presque plus personne ne veut être en face.', function () { return { b: cat(F.courbe(function (t) { return [(t - 0.5) * 16, 3.6 + 2.4 * Math.exp(-Math.pow((t - 0.5) * 7, 2))]; }, 44, { c: C.v, lum: 1.4 }), F.courbe(function (t) { return [(t - 0.5) * 16, 3.2 - 2.2 * Math.exp(-Math.pow((t - 0.5) * 7, 2))]; }, 44, { c: C.r, lum: 1.4 })), cam: FACE, coup: 1 }; }],
      ['L’écart s’ouvre. Et ton stop, lui, est exécuté au premier prix disponible. Pas au prix que tu as écrit.', function () { return { b: cat(F.bougies(F.serie(10, 'Range', 5), { x: -4.6, dx: 0.6, y: 2, e: 0.8 }), [B(1.4, 3.4, 0, 0.7, 5, 0.7, C.r, 0.8), F.niveau(3.4, { l: 12, x: 1 }), F.niveau(1.1, { l: 6, x: 3.4, c: C.r })]), cam: FACE, lab: [{ p: [5.6, 3.8, 0], t: 'TON STOP' }, { p: [6.6, 1.5, 0], t: 'TON EXÉCUTION', c: 'r', f: 1 }] }; }],
      ['Un stop bien placé ne te protège pas de cette minute-là. Une règle écrite avant, si.', function () { return { b: F.mots(['AVANT', 'PENDANT', 'APRÈS'], { h: 1.2, y: 3.7, max: 12 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }]] }
  };

  /* ================= SEMAINE 5 ================= */
  var EL = ['Contexte', 'Zone', 'Fibonacci', 'EMA', 'Figure', 'RSI', 'Signal', 'Risque'];
  function valR(x) { return x.res === '+3' ? 3 : x.res === '-1' ? -1 : x.res === 'autre' ? nb(x.resAutre) : null; }
  function verres(elems, res) {
    var b = [], act = EL.filter(function (e) { return elems.indexOf(e) >= 0; }), n = act.length, co = res == null ? C.or2 : res > 0 ? C.v : C.r, k; EL.forEach(function (e, i) { var on = elems.indexOf(e) >= 0, x = (i - 3.5) * 1.75; b = b.concat(F.anneauX(x, 3.2, on ? 4.4 : 2, on ? 3.4 : 1.6, on ? C.or2 : C.n2, on ? 0.75 : 0.02, 0.13)); });
    for (k = 0; k < 28; k++) { var t = k / 27, x = (t - 0.5) * 17, passe = act.filter(function (e) { return (EL.indexOf(e) - 3.5) * 1.75 < x; }).length, e = 0.08 + passe * 0.075; b.push(B(x, 3.2, 0, 0.62, e, e, passe >= 3 ? co : C.or, 0.5 + passe * 0.4)); } return b;
  }
  S['5-defi'] = {
    amb: { ciel: '#9a5f10', poudre: '#ffe0a0', faisceau: 0.6 }, mots: ['10 SITUATIONS', 'SANS TRICHER'],
    scene: function (d, i, q) {
      var b = [], lab = [], cu = 0;
      if (i === 0) { if (est(q, /^actif$/)) return { b: F.mot(court(d.actif || 'TON TERRAIN', 11), { y: 3.6, h: 2.3, max: 14 }), cam: cam(FACE, { r: 17, a: 0.1 }) }; b = F.bougies(F.serie(28, 'Hausse', 11), { dx: 0.52, y: 1.6, e: 0.8 }); if (d.replay) b = b.map(function (k) { return k.p[0] > 2 ? Object.assign({}, k, { c: C.n2, l: 0, s: [k.s[0], 0.04, k.s[2]], p: [k.p[0], 0.1, k.p[2]] }) : k; }); if (d.mm) b = b.concat(F.courbe(function (t) { return [(t - 0.5) * 14, 1.4 + t * 3.1, 0.5]; }, 24, { c: C.bleu, lum: 1 })); if (d.rsi) b = b.concat(F.courbe(function (t) { return [(t - 0.5) * 14, 0.75 + Math.sin(t * 14) * 0.45, 0.6]; }, 30, { c: C.violet, lum: 1.2, e: 0.08 })); return { b: b, cam: FACE }; }
      if (i === 1) {
        var s = d.situations[Math.min(q.tab.s || 0, d.situations.length - 1)], r = valR(s);
        if (est(q, /\.entree$|\.stop$/)) { var z = rr(s.entree, s.stop, s.objectif); return { b: cat(F.bougies(F.serie(13, 'Creux', 5 + (q.tab.s || 0)), { x: z ? -5.4 : 0, dx: 0.52, y: 0.5 }), z && z.b), cam: FACE, lab: z && z.r ? [{ p: [1.6, (z.ye + z.yo) / 2, 0.6], t: K().fr(z.r, 1) + ' R', f: 1 }] : [] }; }
        return { b: verres(s.elems || [], r), cam: cam(FACE, { r: 18, a: 0.5, e: 0.14 }), lab: EL.map(function (e, k) { return (s.elems || []).indexOf(e) >= 0 ? { p: [(k - 3.5) * 1.75, 6 + (k % 2) * 0.75, 0], t: e.toUpperCase() } : null; }).filter(Boolean) };
      }
      d.situations.forEach(function (s, k) { var r = valR(s) || 0, a = cu; cu += r; b.push(B((k - 4.5) * 1.5, 3 + (a + cu) / 2 * 0.24, 0, 1.24, Math.max(0.12, Math.abs(r) * 0.24), 1.24, r > 0 ? C.v : r < 0 ? C.r : C.n2, r ? 0.3 : 0)); }); b.push(F.niveau(3, { l: 16 }));
      return { b: b, cam: cam(FACE, { a: 0.32 }), lab: [{ p: [6.8, 3.6 + cu * 0.24, 0], t: (cu > 0 ? '+' : '') + K().fr(cu, 1) + ' R', c: cu < 0 ? 'r' : 'v', f: 1 }] };
    },
    pause: { avant: /situations\.0\.elems$/, titre: 'Trois arguments, ou trois fois le même ?', phrases: [
      ['Le RSI dit survendu. Le stochastique aussi. Le MACD ralentit. Trois signaux !', function () { return { b: [-4, 0, 4].map(function (x) { return B(x, 2.4, 0, 2.2, 4.4, 2.2, C.or, 0.12); }), cam: FACE, lab: [{ p: [-4, 5.3, 0], t: 'RSI' }, { p: [0, 5.3, 0], t: 'STOCHASTIQUE' }, { p: [4, 5.3, 0], t: 'MACD' }] }; }],
      ['Sauf que les trois se calculent avec la même chose : les prix récents.', function () { return { b: cat([-4, 0, 4].map(function (x) { return B(x, 4.6, 0, 1.6, 1.6, 1.6, C.or, 0.12); }), [B(0, 0.8, 0, 2, 1.4, 2, C.r, 0.9)], F.pointille([0, 1.6, 0], [-4, 3.6, 0], 12, C.r), F.pointille([0, 1.6, 0], [0, 3.6, 0], 9, C.r), F.pointille([0, 1.6, 0], [4, 3.6, 0], 12, C.r)), cam: FACE, lab: [{ p: [3.6, 0.8, 0], t: 'LA MÊME SOURCE', c: 'r', f: 1 }] }; }],
      ['Tu n’as pas trois arguments. Tu en as un, répété trois fois.', function () { return { b: [B(0, 2.4, 0, 2.4, 4.4, 2.4, C.or, 0.12)], cam: FACE, coup: 0.7 }; }],
      ['Une vraie confluence croise des sources différentes : le contexte, l’endroit, le déclencheur, le risque.', function () { var b = [], P = [[-5, 5.6], [5, 5.6], [-5, 1], [5, 1]]; P.forEach(function (p) { b.push(B(p[0], p[1], 0, 1.5, 1.5, 1.5, C.or, 0.2)); b = b.concat(F.pointille([p[0] * 0.78, 3.3 + (p[1] - 3.3) * 0.78, 0], [p[0] * 0.24, 3.3 + (p[1] - 3.3) * 0.24, 0], 10, C.v)); }); return { b: b.concat(F.anneau(20, 1.1, { y: 3.3, e: 0.3, c: C.v, l: 1.6, tour: 0.4 })), cam: FACE, lab: [{ p: [-5, 6.9, 0], t: 'CONTEXTE' }, { p: [5, 6.9, 0], t: 'ENDROIT' }, { p: [-5, -0.2, 0], t: 'DÉCLENCHEUR' }, { p: [5, -0.2, 0], t: 'RISQUE' }] }; }],
      ['Le test est simple : si tu retires un élément, est-ce que tu perds une information ?', function () { return { b: verres(['Contexte', 'Zone', 'Signal', 'Risque'], 3), cam: cam(FACE, { a: 0.5 }) }; }]] }
  };
  S['5-livrable'] = {
    amb: { ciel: '#9a5f10', poudre: '#ffe0a0', faisceau: 0.6 }, mots: ['2 ZONES', 'ÉCRITES AVANT'],
    scene: function (d, i, q) {
      if (i === 0) { var O = ['Fibonacci', 'RSI', 'Moyennes mobiles', 'Supports et résistances', 'Lignes de tendance', 'Bougies de retournement', 'Liquidité', 'Autre'], b = []; O.forEach(function (o, k) { var on = d.outils.indexOf(o) >= 0, a = k / 8 * TAU; b.push(B(Math.sin(a) * 4.6, on ? 3.2 + Math.cos(a) * 2.6 : 0.5, on ? 0 : Math.cos(a) * 3, on ? 1.5 : 1, on ? 1.5 : 1, on ? 1.5 : 1, on ? C.or2 : C.n2, on ? 0.4 : 0)); if (on) b = b.concat(F.pointille([Math.sin(a) * 3.5, 3.2 + Math.cos(a) * 2, 0], [Math.sin(a) * 1.4, 3.2 + Math.cos(a) * 0.9, 0], 7, C.or2)); }); return { b: b.concat(F.anneau(18, 0.95, { y: 3.2, e: 0.3, c: d.outils.length >= 3 ? C.v : C.or, l: d.outils.length >= 3 ? 1.4 : 0.1, tour: 0.4 })), cam: FACE }; }
      var z = d.zones[i - 1], sc = !!z.scelle, n = 18, b2 = F.bougies(F.serie(n, i === 1 ? 'Baisse' : 'Hausse', 6 + i), { x: -3.6, dx: 0.54, y: 0.8, e: 0.95 }), y = i === 1 ? 1.4 : 5.4, lab = [];
      if (est(q, /\.actif$/) && !sc) return { b: F.mot(court(z.actif || 'ZONE ' + 'AB'[i - 1], 11), { y: 3.6, h: 2.3, max: 14 }), cam: cam(FACE, { r: 17, a: 0.1 }) };
      if (pl(z.ou)) b2.push(B(4, y, 0, 6.4, 1.1, 2, C.or, 0.35)); if (pl(z.quand)) b2 = b2.concat(F.pointille([1.4, i === 1 ? 1.6 : 5.2, 0], [3.4, y + (i === 1 ? 0.7 : -0.7), 0], 9)); if (pl(z.maintenant)) b2 = b2.concat(F.fleche([4, y, 1.2], [7.2, i === 1 ? 5.4 : 1.4, 1.2], i === 1 ? C.v : C.r, 1.6, 0.2)); if (pl(z.invalid) || pl(z.stop)) b2.push(F.niveau(i === 1 ? 0.45 : 6.6, { x: 4, l: 7, c: C.r }));
      if (pl(z.entree)) lab.push({ p: [8, y, 0], t: z.entree }); if (sc) b2 = b2.concat(F.sceau(4, y, 2.2, 1.5), F.cadre(0.4, 3.5, 2, 17, 7.2, C.or2, 0.9, 0.12));
      return { b: b2, lab: lab, cam: cam(FACE, { x: 1.2, r: 18.5, y: 3.5 }) };
    },
    pause: { avant: /zones\.0\.ou$/, titre: 'Après coup, tout est évident', phrases: [
      ['Regarde ce graphique. Le point d’entrée saute aux yeux.', function () { return { b: cat(F.bougies(F.serie(30, 'Creux', 7), { dx: 0.5, y: 0.8 }), F.anneau(18, 1, { x: 0.3, y: 1.6, z: 0.6, e: 0.14, c: C.or2, l: 2, tour: 0.5 })), cam: FACE }; }],
      ['Maintenant, enlève tout ce que tu ne savais pas à ce moment-là.', function () { return { b: F.bougies(F.serie(30, 'Creux', 7).slice(0, 16), { x: -3.5, dx: 0.5, y: 0.8 }), cam: FACE, coup: 0.5 }; }],
      ['C’est là que tu décides, en vrai. Avec un bord, et rien après.', function () { return { b: cat(F.bougies(F.serie(30, 'Creux', 7).slice(0, 16), { x: -3.5, dx: 0.5, y: 0.8 }), F.pointille([1, 1.7, 0], [7, 5.6, 0], 13, C.v, 0.7), F.pointille([1, 1.7, 0], [7, 0.4, 0], 13, C.r, 0.7)), cam: cam(FACE, { x: 1 }) }; }],
      ['Notre mémoire réécrit très vite : « je le savais ». Un scénario scellé, elle ne peut pas le réécrire.', function () { return { b: F.sceau(0, 3.5, 0, 3), cam: cam(FACE, { r: 14 }) }; }],
      ['Écris-le avant. Scelle-le. Et laisse le prix te répondre.', function () { return { b: F.mots(['ÉCRIS', 'SCELLE', 'OBSERVE'], { h: 1.2, y: 3.7, max: 12 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }]] }
  };

  /* ================= SEMAINE 6 ================= */
  S['6-defi'] = {
    amb: { ciel: '#06616c', poudre: '#9ff3ff', faisceau: 0.9, taille: 1.5 }, mots: ['LA CHASSE', 'AUX EMPREINTES'],
    scene: function (d, i, q) {
      var b = [], lab = [], RE = { 'Respect': C.v, 'Cassure': C.r, 'Pas encore testé': C.or2 };
      if (i === 0) { d.m1.actifs.forEach(function (a, k) { var x = (k - 1) * 5.6; a.ob.forEach(function (o, j) { b.push(B(x, 1 + j * 2, 0, 4.2, 1.2, 2.4, pl(o.zone) ? RE[o.reac] || C.or : C.n2, pl(o.zone) ? 0.35 : 0.01)); }); lab.push({ p: [x, 5.1, 0], t: court(a.nom || 'ACTIF ' + (k + 1), 9) }); }); var ak = est(q, /m1\.actifs\.(\d)/) ? +/m1\.actifs\.(\d)/.exec(q.k)[1] : 1; return { b: b.concat(F.eau({ y: 6.4, n: 16, m: 7, a: 0.2, l: 0.1 })), lab: lab, cam: cam(FACE, { x: (ak - 1) * 4, y: 3, r: 17, e: 0.02 }) }; }
      if (i === 1) { var fv = d.m2.fvgs, n = fv.length; fv.forEach(function (f, k) { var x = (k - (n - 1) / 2) * 4.4, h = f.comblee === 'Oui' ? 1.5 : f.comblee === 'En partie' ? 0.75 : 0, up = f.sens !== 'Baissière', co = up ? C.v : C.r; b.push(B(x - 1.1, up ? 1.2 : 5, 0, 0.8, 1.6, 0.8, co, 0.2), B(x, 3.1, 0, 0.8, 3.6, 0.8, co, 0.3), B(x + 1.1, up ? 5 : 1.2, 0, 0.8, 1.6, 0.8, co, 0.2)); if (h) b.push(B(x, 3.1 - (1.5 - h) / 2, 0.1, 3.4, h, 1.8, C.eau, 0.6)); b = b.concat(F.cadre(x, 3.1, 0.5, 3.4, 1.5, C.or2, pl(f.date) ? 1.4 : 0.1, 0.07)); }); return { b: b, cam: cam(FACE, { r: Math.max(16, n * 4) }) }; }
      if (i === 2) { var m = d.m3; b = F.bougies(F.serie(24, 'Hausse', 14), { dx: 0.6, y: 1, e: 0.9 }); if (pl(m.interne)) b.push(B(0.6, 2.6, 0.2, 5, 0.3, 2.4, C.eau, m.alle === 'Vers l’interne' ? 2 : 0.6)); if (pl(m.externe)) b.push(B(1, 6.5, 0.2, 12, 0.3, 2.4, C.eau, m.alle === 'Vers l’externe' ? 2 : 0.6), B(-2, 0.5, 0.2, 9, 0.3, 2.4, C.eau, 0.5)); if (m.alle === 'Vers l’externe') b = b.concat(F.fleche([7, 5, 1], [8.4, 6.6, 1], C.or2, 2, 0.2)); if (m.alle === 'Vers l’interne') b = b.concat(F.fleche([7, 5, 1], [4, 2.9, 1], C.or2, 2, 0.2)); return { b: b, cam: FACE, lab: [].concat(pl(m.interne) ? [{ p: [0.6, 2, 1], t: 'INTERNE' }] : [], pl(m.externe) ? [{ p: [1, 7.1, 1], t: 'EXTERNE' }] : []) }; }
      if (i === 3) { var w = d.m4, se = F.serie(12, 'Range', 3), nc = nb(w.clot) || 0; b = F.bougies(se, { x: -3.6, dx: 0.62, y: 0.6, e: 0.85 }).concat([F.niveau(3.9, { l: 15 })]); b = b.concat([B(1, 3.3, 0, 0.5, 1, 0.5, C.v, 0.3), B(1, 4.2, 0, 0.1, 3, 0.1, C.v, 0.5)]); if (w.clot !== '') for (var k = 0; k < 4; k++) { var hy = nc >= 2 ? 4.4 + k * 0.6 : nc === 1 ? [4.3, 3.6, 3.7, 3.5][k] : 3.1 - k * 0.6; b.push(B(1.7 + k * 0.7, hy, 0, 0.5, 0.8, 0.5, nc >= 2 || (nc === 1 && k === 0) ? C.v : C.r, 0.4)); } if (w.classe) b = b.concat(F.mot(w.classe === 'Sweep' ? 'SWEEP' : 'ACCEPTATION', { y: 6.8, h: 1, max: 9, c: w.classe === 'Sweep' ? C.r : C.v, l: 0.7 })); return { b: b, cam: cam(FACE, { y: 3.8 }), lab: [{ p: [6.4, 4.3, 0], t: w.niveau || 'LE NIVEAU' }] }; }
      var ca = d.captures; ca.forEach(function (c, k) { var x = (k - (ca.length - 1) / 2) * 4.6, on = pl(c.lien); b = b.concat(F.cadre(x, 3.4, 0, 3.9, 3, on ? C.or2 : C.laiton, on ? 1.1 : 0.05, 0.16)); if (on) b = b.concat(F.bougies(F.serie(9, ['Hausse', 'Baisse', 'Creux', 'Sommet', 'Range'][k % 5], k + 2), { x: x, dx: 0.36, y: 2.2, e: 0.42 })); b.push(B(x, 1.4, 0, Math.max(0.1, 3.6 * Math.min(1, lg(c.com) / 2)), 0.16, 0.3, C.eau, 1.2)); }); return { b: b, cam: cam(FACE, { r: Math.max(16, ca.length * 4.6) }) };
    },
    pause: { avant: /^m4\.clot$/, titre: 'Dépasser n’est pas accepter', phrases: [
      ['Au-dessus d’un sommet bien visible, il y a des ordres qui attendent. Beaucoup de stops.', function () { return { b: cat(F.bougies(F.serie(16, 'Range', 6), { x: -2.6, dx: 0.62, y: 0.8, e: 0.85 }), [F.niveau(4, { l: 16 })], F.grille(24, 12, { y: 4.4, d: 0.8, e: 0.3, x: 0, c: C.eau, l: 1.2 })), cam: FACE, lab: [{ p: [5.6, 5.4, 0], t: 'DES STOPS EN ATTENTE' }] }; }],
      ['Le prix passe au-dessus. Est-ce une cassure ? À cet instant, personne n’en sait rien.', function () { return { b: cat(F.bougies(F.serie(16, 'Range', 6), { x: -2.6, dx: 0.62, y: 0.8, e: 0.85 }), [F.niveau(4, { l: 16 }), B(3.2, 4.1, 0, 0.55, 2.2, 0.55, C.v, 0.6)]), cam: FACE, coup: 0.5 }; }],
      ['Il ressort aussitôt et clôture dessous : le marché est venu chercher les ordres, pas s’installer. C’est un sweep.', function () { return { b: cat(F.bougies(F.serie(16, 'Range', 6), { x: -2.6, dx: 0.62, y: 0.8, e: 0.85 }), [F.niveau(4, { l: 16 }), B(3.2, 3.2, 0, 0.55, 0.9, 0.55, C.r, 0.6), B(3.2, 4.1, 0, 0.12, 2.6, 0.12, C.r, 0.8), B(3.9, 2.6, 0, 0.55, 1.3, 0.55, C.r, 0.4), B(4.6, 1.8, 0, 0.55, 1.2, 0.55, C.r, 0.4)]), cam: FACE, lab: [{ p: [3.2, 5.9, 0], t: 'SWEEP', c: 'r', f: 1 }] }; }],
      ['Deux clôtures au-delà : le marché accepte de traiter à ce prix. C’est une acceptation.', function () { return { b: cat(F.bougies(F.serie(16, 'Range', 6), { x: -2.6, dx: 0.62, y: 0.8, e: 0.85 }), [F.niveau(4, { l: 16 }), B(3.2, 4.1, 0, 0.55, 1.6, 0.55, C.v, 0.6), B(3.9, 5, 0, 0.55, 0.9, 0.55, C.v, 0.6), B(4.6, 5.7, 0, 0.55, 1, 0.55, C.v, 0.4)]), cam: FACE, lab: [{ p: [4, 6.9, 0], t: 'ACCEPTATION', c: 'v', f: 1 }] }; }],
      ['Une seule clôture au-delà ? Alors ta réponse est : je ne sais pas encore. Et c’est une vraie réponse.', function () { return { b: F.mots(['PAS ENCORE', 'TRANCHÉ'], { h: 1.6, y: 3.7, max: 13, c: C.eau }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }]] }
  };
  function verrous(d, act) { var o = d.oblig.filter(pl).length, n = Math.max(5, d.oblig.length), x = d.exclu.filter(pl).length, b = F.anneau(n * 4, 3.1, { y: 3.8, e: 0.7, p: 0.8, jeu: 0.95 }, function (k) { var on = Math.floor(k / 4) < o; return { c: on ? C.or2 : C.n2, l: on ? 0.8 : 0.02 }; }); b = b.concat(F.anneau(30, 2.2, { y: 3.8, e: 0.3, c: C.or, l: 0.05, tour: 0.12 }), F.sceau(0, 3.8, 0.2, 1.1, o >= 5 ? C.or2 : C.laiton)); for (var k = 0; k < Math.min(6, d.exclu.length); k++) b.push(B(-6.4, 1.2 + k * 1.05, 0, 2.6, 0.4, 0.5, k < x ? C.r : C.n2, k < x ? 0.9 : 0.01), B(6.4, 1.2 + k * 1.05, 0, 2.6, 0.4, 0.5, k < x ? C.r : C.n2, k < x ? 0.9 : 0.01)); return b; }
  S['6-livrable'] = {
    amb: { ciel: '#06616c', poudre: '#9ff3ff', faisceau: 0.8, taille: 1.3 }, mots: ['TA CHECK-LIST', 'DÉCIDE'],
    scene: function (d, i, q) {
      if (i === 2 || i === 3) { var e = d.exemples[i - 2], b = [], o = d.oblig.filter(pl).length || 5, k, manque = false; for (k = 0; k < o; k++) { var on = !!e.c[k]; if (!on) manque = true; b = b.concat(F.anneauX((k - (o - 1) / 2) * 2.3, 2.7, 4.6, 3.4, on ? C.v : C.n2, on ? 1 : 0.02, 0.2)); } var ex = Object.keys(e.x || {}).some(function (z) { return e.x[z]; }); b.push(B(manque || ex ? -7 + Object.keys(e.c).filter(function (z) { return e.c[z]; }).length * 2.1 : 7.4, 2.6, 0, 1, 1, 1, ex ? C.r : C.or2, 1.2)); if (ex) b.push(B(6.4, 2.6, 0, 0.5, 5, 3.4, C.r, 0.8)); return { b: b, cam: cam(FACE, { a: 0.5, y: 2.6 }), lab: [{ p: [0, 5.9, 0], t: i === 2 ? 'TOUT DOIT PASSER' : 'TA LISTE DIT NON', c: i === 2 ? 'v' : 'r' }] }; }
      return { b: verrous(d), cam: cam(FACE, { y: 3.8, r: 18, a: 0.2 }) };
    },
    pause: { avant: /^exclu\.0$/, titre: 'Un seul « non » suffit', phrases: [
      ['Ta liste ouvre la porte quand tout est coché.', function () { return { b: F.porte(0, 0, true, C.v, 1, { w: 4 }), cam: cam(FACE, { y: 2.6, r: 15 }) }; }],
      ['Mais le vrai danger, c’est le beau setup, au mauvais moment.', function () { return { b: cat(F.bougies(F.serie(24, 'Cassure', 4), { dx: 0.6, y: 0.7 }), F.anneau(12, 1, { x: 5.6, y: 5.6, z: 1, e: 0.4, c: C.r, l: 1.8, tour: 0.8 })), cam: FACE }; }],
      ['L’annonce dans dix minutes. La limite du jour déjà atteinte. La fatigue.', function () { return { b: [-4.4, 0, 4.4].map(function (x) { return B(x, 2.4, 0, 0.7, 4.8, 3.4, C.r, 0.6); }), cam: cam(FACE, { a: 0.6 }) }; }],
      ['Une exclusion ne se compense pas. Dix critères cochés n’effacent pas un « non ».', function () { return { b: cat(F.grille(10, 10, { d: 1.2, e: 0.9, h: 0.9, c: C.v, l: 0.3, z: 2 }), [B(0, 2.6, -1, 13, 4.6, 0.5, C.r, 0.5)]), cam: FACE, coup: 0.9 }; }],
      ['C’est elle qui te protège les jours où tout ton corps dit oui.', function () { return { b: F.mot('NON.', { y: 3.6, h: 3, max: 12, c: C.r, l: 0.5 }), cam: cam(FACE, { r: 15, a: 0.1 }) }; }]] }
  };

  /* ================= SEMAINE 7 ================= */
  function foule(n, col, fn, o) { o = o || {}; var b = [], li = Math.ceil(n / col), d = o.d || 1.15; for (var i = 0; i < n; i++) { var a = fn(i) || {}; b = b.concat(F.pion((o.x || 0) + ((i % col) - (col - 1) / 2) * d, (o.z || 0) + (Math.floor(i / col) - (li - 1) / 2) * d, o.e || 0.95, a.c || C.or, a.l == null ? 0.04 : a.l, { r: a.r, y: a.y })); } return b; }
  S['7-defi'] = {
    amb: { ciel: '#6e1522', poudre: '#ffb9b0', faisceau: 0.4 }, mots: ['EN FLAGRANT', 'DÉLIT'],
    scene: function (d, i, q) {
      if (i === 0) return { b: cat(F.mot('POURQUOI', { y: 5, h: 1.5, max: 12, l: d.fiche ? 0.4 : 0.1 }), F.mot('J’ENTRE ?', { y: 2.6, h: 1.5, max: 12, l: d.fiche ? 0.4 : 0.1 })), cam: cam(FACE, { r: 16, a: 0.12 }) };
      var n = d.releves.length, a = Math.min(q.tab.r || 0, n - 1), b = [];
      if (i === 1) { d.releves.forEach(function (r, k) { var x = (k - (n - 1) / 2) * 2, plan = r.rep === 'plan', co = !r.rep ? C.n2 : plan ? C.or2 : C.r; b = b.concat(F.pion(x, k === a ? 1.4 : 0, k === a ? 2.6 : 1.6, co, r.rep ? 0.35 : 0.01)); }); b = b.concat(F.anneau(40, 7.4, { plat: 1, y: 0.15, e: 0.1, h: 0.1, c: C.r, l: 1, tour: 0.35 })); var R = d.releves[a] || {}; return { b: b, cam: cam(FACE, { x: (a - (n - 1) / 2) * 1.4, y: 2, r: 14 }), lab: R.rep ? [{ p: [(a - (n - 1) / 2) * 2, 4.1, 1.4], t: R.rep === 'plan' ? 'MON PLAN' : 'PRIS EN FLAGRANT DÉLIT', c: R.rep === 'plan' ? '' : 'r', f: 1 }] : [] }; }
      var cpt = { plan: 0, fomo: 0, vengeance: 0, raison: 0, autre: 0 }; d.releves.forEach(function (r) { if (cpt[r.rep] != null) cpt[r.rep]++; }); var ks = Object.keys(cpt), mx = Math.max(1, Math.max.apply(null, ks.map(function (k) { return cpt[k]; }))); ks.forEach(function (k, j) { var h = 0.25 + cpt[k] / mx * 5; b.push(B((j - 2) * 2.6, h / 2, 0, 1.8, h, 1.8, k === 'plan' ? C.or2 : C.r, cpt[k] ? 0.25 : 0.01)); }); return { b: b, cam: cam(FACE, { a: 0.36, y: 2.8 }), lab: ks.map(function (k, j) { return { p: [(j - 2) * 2.6, 1 + cpt[k] / mx * 5, 0], t: ['PLAN', 'RATER', 'VENGER', 'RAISON', 'AUTRE'][j] + ' · ' + cpt[k] }; }) };
    },
    pause: { avant: /releves\.0\.rep$|releves\.0\.moment$/, titre: 'Ton cerveau plaide, il n’enquête pas', phrases: [
      ['Tu as envie d’acheter. Tu ouvres le graphique pour vérifier.', function () { return { b: F.bougies(F.serie(26, 'Range', 6), { dx: 0.6, y: 1.2 }), cam: FACE }; }],
      ['Et là, tu ne vois plus que les bougies vertes.', function () { return { b: F.bougies(F.serie(26, 'Range', 6), { dx: 0.6, y: 1.2 }).map(function (k) { return k.c === C.r ? Object.assign({}, k, { c: C.n2, l: 0 }) : Object.assign({}, k, { l: 1 }); }), cam: FACE, coup: 0.4 }; }],
      ['Ton cerveau ne cherche pas la vérité. Il cherche des preuves pour une décision déjà prise.', function () { return { b: foule(25, 5, function (i) { return i === 12 ? { c: C.r, l: 1 } : { c: C.n2 }; }, { d: 1.7, e: 1.3 }), cam: cam(HAUT, { r: 15, e: 0.4 }) }; }],
      ['Tu ne peux pas empêcher un biais d’arriver. Tu peux le nommer au moment où il parle.', function () { return { b: cat(F.pion(0, 0, 3.2, C.r, 0.5), F.anneau(34, 3.4, { y: 2.4, e: 0.16, c: C.or2, l: 1.8, tour: 0.35 })), cam: cam(FACE, { y: 2.4, r: 14 }) }; }],
      ['Nommé, il perd déjà une partie de sa force. C’est tout l’exercice de cette semaine.', function () { return { b: F.mots(['JE TE', 'VOIS.'], { h: 2, y: 3.7, max: 13 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }]] }
  };
  S['7-livrable'] = {
    amb: { ciel: '#6e1522', poudre: '#ffb9b0', faisceau: 0.45 }, mots: ['3 BIAIS', '3 PARADES'],
    scene: function (d, i, q) {
      var b = [], lab = [], a = q.tab.b || 0;
      if (i === 2) { var E = ['levier', 'risque', 'confiance', 'couper']; E.forEach(function (e, k) { var on = d.entonnoir === e; b = b.concat(F.anneau(40 - k * 8, 5.2 - k * 1.15, { plat: 1, y: 6.2 - k * 1.65, e: 0.4, h: on ? 0.8 : 0.4, c: on ? C.r : C.or, l: on ? 1.4 : 0.05, tour: 0.1 + k * 0.08 })); }); for (var k = 0; k < 26; k++) { var t = (k * 0.618) % 1, r = 4.8 * (1 - t) + 0.4; b.push(B(Math.sin(k * 2.4) * r, 7 - t * 6.4, Math.cos(k * 2.4) * r, 0.24, 0.24, 0.24, C.or2, 1, { tour: { c: [0, 0, 0], ax: 'y', v: 0.5 } })); } return { b: b, cam: cam(FACE, { y: 3.6, e: 0.24, r: 18 }) }; }
      d.biais.forEach(function (x, k) { var X = (k - 1) * 5, c = pl(x.parade), act = i === 0 && k === a, n = pl(x.nom); b = b.concat(F.pion(X, 0, act ? 3.6 : 2.7, n ? C.r : C.n2, n ? (c ? 0.08 : 0.4) : 0.01)); if (c) b = b.concat(F.anneau(30, 2.3, { x: X, y: 2, z: 0.4, e: 0.26, c: C.or2, l: 1.3, tour: 0.25 }), F.cadre(X, 2, 1.2, 1.5, 1.5, C.or2, 0.6, 0.12)); lab.push({ p: [X, 5.2, 0], t: x.cout ? 'COÛT : ' + x.cout + ' ' + x.unite : 'BIAIS ' + (k + 1), c: x.cout ? 'r' : '', f: act }); });
      if (i === 3) b = b.concat([B(0, 0.12, 0, 16, 0.24, 5, d.planAJour ? C.or : C.n2, d.planAJour ? 0.12 : 0)]);
      return { b: b, lab: lab, cam: cam(FACE, { x: i === 0 ? (a - 1) * 3.4 : 0, y: 2.5, r: i === 0 ? 15 : 17.5 }) };
    },
    pause: { avant: /biais\.0\.parade$/, titre: 'La volonté se négocie. Une règle, non.', phrases: [
      ['« Je ferai plus attention. » C’est la parade la plus courante. Et la moins efficace.', function () { return { b: F.mots(['JE FERAI', 'ATTENTION'], { h: 1.6, y: 3.7, max: 13, c: C.n2, l: 0.02 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }],
      ['Parce que le jour où le biais arrive, c’est lui qui tient le micro.', function () { return { b: cat(F.pion(0, 0, 3.4, C.r, 0.6), F.anneau(26, 3.8, { plat: 1, y: 0.2, e: 0.12, h: 0.12, c: C.r, l: 1.4, tour: 0.5 })), cam: cam(FACE, { y: 2.4, r: 14 }), coup: 0.5 }; }],
      ['Une parade mécanique ne discute pas. Après deux pertes, la plateforme est fermée. Point.', function () { return { b: F.porte(0, 0, false, C.or, 1, { w: 4.4 }), cam: cam(FACE, { y: 2.6, r: 15 }), coup: 0.9 }; }],
      ['Une bonne parade a un chiffre, un moment et un geste. Quelqu’un d’autre que toi pourrait la faire appliquer.', function () { return { b: [-4.6, 0, 4.6].map(function (x) { return B(x, 2.2, 0, 2.6, 4, 2.6, C.or, 0.12); }), cam: FACE, lab: [{ p: [-4.6, 5, 0], t: 'UN CHIFFRE' }, { p: [0, 5, 0], t: 'UN MOMENT' }, { p: [4.6, 5, 0], t: 'UN GESTE' }] }; }]] }
  };

  /* ================= SEMAINE 8 ================= */
  var PH8 = ['Optimisme', 'Enthousiasme', 'Euphorie', 'Déni', 'Inquiétude', 'Peur', 'Panique', 'Capitulation', 'Désespoir'], HY = [2.6, 4.3, 6.5, 5.5, 4.4, 3.2, 2, 1.1, 0.7];
  function hCycle(t) { var x = t * 8, k = Math.min(7, Math.floor(x)), u = U.doux(x - k); return HY[k] + (HY[k + 1] - HY[k]) * u; }
  function cycle(o) { o = o || {}; return F.courbe(function (t) { return [(t - 0.5) * 15.5, hCycle(t), 0]; }, 64, { e: 0.2, p: 1.7, c: function (t) { return t < 0.18 ? C.v : t < 0.34 ? C.or2 : t < 0.75 ? C.r : C.bleu; }, lum: o.l == null ? 0.5 : o.l }); }
  function bille(ph, c, n) { var k = PH8.indexOf(ph); if (k < 0) return []; var x = (k / 8 - 0.5) * 15.5, y = HY[k] + 0.95; return F.anneau(14, 0.55, { x: x, y: y, e: 0.24, c: c, l: 1.6, tour: 0.8 }).concat([B(x, y, 0, 0.62, 0.62, 0.62, c, 1.2, { r: [0.4, 0.4, PI / 4] })]); }
  S['8-defi'] = {
    amb: { ciel: '#2a3f78', poudre: '#c9d6ff', faisceau: 0.4, chute: 1 }, mots: ['EUPHORIE ?', 'PANIQUE ?', 'OÙ EN EST-ON ?'],
    scene: function (d, i, q) {
      if (i < 2) { var x = d.actifs[i]; if (est(q, /\.nom$/)) return { b: F.mot(court(x.nom || 'TON ACTIF', 11), { y: 3.6, h: 2.3, max: 14 }), cam: cam(FACE, { r: 17, a: 0.1 }) }; var k = PH8.indexOf(x.phase); return { b: cycle().concat(bille(x.phase, C.or2)), cam: cam(FACE, { x: k < 0 ? 0 : (k / 8 - 0.5) * 12, r: k < 0 ? 19 : 16, a: 0.3 - (k < 0 ? 0 : (k - 4) * 0.05), y: 3.6 }), lab: k < 0 ? [] : [{ p: [(k / 8 - 0.5) * 15.5, HY[k] + 2.1, 0], t: x.phase.toUpperCase(), f: 1 }] }; }
      if (i === 2) { var b = cycle({ l: 0.15 }), lab = []; (d.episode.phases || []).forEach(function (p) { b = b.concat(bille(p, C.or2)); var k = PH8.indexOf(p), pt = d.episode.points[p] || {}; if (pt.niveau) lab.push({ p: [(k / 8 - 0.5) * 15.5, HY[k] + 2, 0], t: pt.niveau }); }); return { b: b, lab: lab, cam: cam(FACE, { r: 19, y: 3.6 }) }; }
      return { b: cycle().concat(bille(d.actifs[0].phase, C.or2), bille(d.actifs[1].phase, C.glace)), cam: cam(FACE, { r: 19, a: 0.42, y: 3.6 }) };
    },
    pause: { avant: /actifs\.0\.phase$/, titre: 'Le moment le plus rassurant est souvent le plus risqué', phrases: [
      ['En bas, personne n’en parle. Les titres annoncent le pire.', function () { return { b: cycle({ l: 0.12 }).concat(bille('Désespoir', C.bleu)), cam: cam(FACE, { x: 5, r: 13, y: 2 }) }; }],
      ['Puis ça monte, et on se sent de mieux en mieux.', function () { return { b: cycle({ l: 0.12 }).concat(bille('Enthousiasme', C.v)), cam: cam(FACE, { x: -5, r: 13, y: 4 }) }; }],
      ['En haut, tout le monde est d’accord. Même ton coiffeur a un avis.', function () { return { b: cycle({ l: 0.3 }).concat(bille('Euphorie', C.or2), foule(14, 7, function () { return { c: C.or, l: 0.1 }; }, { x: -3.8, z: 3, d: 1, e: 0.8 })), cam: cam(FACE, { x: -3.4, r: 17, y: 4.4 }) }; }],
      ['Mais si tout le monde a déjà acheté, qui reste-t-il pour faire monter le prix ?', function () { return { b: cycle({ l: 0.8 }).concat(bille('Déni', C.r)), cam: cam(FACE, { r: 19 }), coup: 0.8 }; }],
      ['Ton confort n’est pas un argument. C’est une information sur la foule, et tu en fais partie.', function () { return { b: foule(100, 20, function (i) { return i === 47 ? { c: C.or2, l: 1.4 } : { c: C.n2, l: 0.01 }; }, { d: 0.86, e: 0.8 }), cam: cam(HAUT, { r: 17, e: 0.4 }) }; }]] }
  };
  S['8-livrable'] = {
    amb: { ciel: '#2a3f78', poudre: '#c9d6ff', faisceau: 0.45, chute: 0.7 }, mots: ['TES ÉMOTIONS', 'EN DONNÉES'],
    scene: function (d, i, q) {
      var E = ['Sérénité', 'Confiance', 'Impatience', 'Peur', 'Avidité', 'Doute', 'Excès de confiance', 'FOMO', 'Frustration'], b = [], lab = [];
      if (i === 0) { E.forEach(function (e, k) { var a = nb(d.compte.entree[e]) || 0, s = nb(d.compte.sortie[e]) || 0, x = (k - 4) * 1.75, co = k < 2 ? C.v : C.r; b.push(B(x - 0.36, 0.1 + a * 0.35, 0, 0.62, 0.2 + a * 0.7, 0.9, a ? co : C.n2, a ? 0.35 : 0), B(x + 0.36, 0.1 + s * 0.35, 0, 0.62, 0.2 + s * 0.7, 0.9, s ? C.or2 : C.n2, s ? 0.35 : 0)); if (a || s) lab.push({ p: [x, 1 + Math.max(a, s) * 0.7, 0], t: e.toUpperCase() }); }); return { b: b, lab: lab, cam: cam(FACE, { a: 0.3, y: 2.4, r: 17 }) }; }
      if (i === 1) { var cote = function (l, x, c, r) { var n = Math.max(1, l.length); return F.anneau(26, 1.4 + n * 0.22, { x: x, y: 3.4, e: 0.36, c: l.length ? c : C.n2, l: l.length ? 0.7 : 0.02, tour: 0.2 }).concat(pl(r) ? F.mot(court(r, 6), { x: x, y: 3.4, h: 1, max: 2.6, c: c, l: 0.8 }) : [B(x, 3.4, 0, 0.8, 0.8, 0.8, l.length ? c : C.n2, 0.3)]); }; return { b: cat(cote(d.respecte, -4, C.v, d.rRespecte), cote(d.trahi, 4, C.r, d.rTrahi)), cam: FACE, lab: [{ p: [-4, 6.6, 0], t: 'PLAN RESPECTÉ', c: 'v' }, { p: [4, 6.6, 0], t: 'PLAN TRAHI', c: 'r' }] }; }
      if (i === 2) { var n = d.interdits.length; for (var k = 0; k < 11; k++) b.push(B((k - 5) * 0.72, 3, 2, 0.12, 6, 0.12, C.or, 0.1)); b.push(B(0, 6.05, 0, 8, 0.24, 4.4, C.or, 0.08), B(0, 0.12, 0, 8, 0.24, 4.4, C.or, 0.08)); for (k = 0; k < 11; k++) b.push(B((k - 5) * 0.72, 3, -2, 0.12, 6, 0.12, C.or, 0.03)); for (k = 0; k < 8 + n * 6; k++) b.push(B(Math.sin(k * 2.4) * (0.5 + (k % 5) * 0.35), 1.4 + (k * 0.618 % 1) * 3.4, Math.cos(k * 2.4) * 1.1, 0.4, 0.4, 0.4, n ? C.r : C.n2, n ? 1 : 0.01, { tour: { c: [0, 0, 0], ax: 'y', v: 1.1 } })); return { b: b, cam: cam(FACE, { y: 3, r: 16 }) }; }
      return { b: d.regles.map(function (r, j) { return B((j - 0.5) * 5, pl(r) ? 2.6 : 0.5, 0, 2.8, pl(r) ? 5.2 : 1, 1, pl(r) ? C.or : C.n2, pl(r) ? 0.14 : 0.01); }).concat(d.auPlan ? F.anneau(40, 5.4, { plat: 1, y: 0.15, e: 0.16, h: 0.16, c: C.or2, l: 1.2, tour: 0.2 }) : []), cam: cam(FACE, { y: 2.6 }) };
    },
    pause: { avant: /^respecte$/, titre: 'Une émotion n’est pas une faute', phrases: [
      ['Avoir peur devant un écran, c’est normal. Avoir envie de se refaire aussi.', function () { return { b: F.anneau(40, 2.6, { y: 3.4, e: 0.4, c: C.r, l: 0.8, tour: 0.3 }), cam: cam(FACE, { r: 14 }) }; }],
      ['Le problème commence quand tu ne la vois pas passer.', function () { return { b: cat(F.bougies(F.serie(20, 'Range', 3), { dx: 0.6, y: 1 }), F.courbe(function (t) { return [(t - 0.5) * 15, 1 + Math.exp(-Math.pow((t - 0.6) * 6, 2)) * 5.4, 1.4]; }, 40, { c: C.r, lum: 1.6 })), cam: FACE, coup: 0.4 }; }],
      ['Alors tu vas la compter, comme un taux de réussite. Quel état, quel trade, quel résultat.', function () { return { b: [3, 1, 4, 2, 5, 1, 2].map(function (h, k) { return B((k - 3) * 1.9, h * 0.55, 0, 1.3, h * 1.1, 1.3, k % 2 ? C.r : C.or, 0.2); }), cam: cam(FACE, { a: 0.35, y: 2.6 }) }; }],
      ['Au bout de quelques semaines, un motif apparaît. Et un motif, ça se transforme en règle.', function () { return { b: F.mot('UN MOTIF', { y: 3.6, h: 2, max: 13 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }]] }
  };

  /* ================= SEMAINE 9 ================= */
  function trois(d, v) { var L = ['avant', 'pendant', 'apres'], P = [[-4.6, 3.1, 2.3], [0, 4.4, 2.1], [4.5, 3, 2.2]], b = []; L.forEach(function (k, j) { var n = (d[k] || []).filter(pl).length, p = P[j]; b = b.concat(F.engrenage(p[0], p[1], 0, p[2], 12, { v: (n ? 0.35 : 0) * (j % 2 ? -1 : 1) * (v || 1), c: n ? C.or : C.n2, cd: n ? C.or2 : C.n2, ld: n ? 0.25 : 0.01, lm: n ? 1 : 0 })); }); return b; }
  var LAB9 = [{ p: [-4.6, 6.2, 0], t: 'AVANT' }, { p: [0, 7.4, 0], t: 'PENDANT' }, { p: [4.5, 6, 0], t: 'APRÈS' }];
  S['9-defi'] = {
    amb: { ciel: '#6d6047', poudre: '#fff2d6', faisceau: 0.7, cielF: 0.3 }, mots: ['ÉCRITE', 'PUIS TENUE'], halte: {},
    scene: function (d, i, q) {
      if (i === 0) { var f = est(q, /^avant\./) ? -3 : est(q, /^apres\./) ? 3 : 0; return { b: trois(d), cam: cam(FACE, { x: f, y: 3.6, r: 17.5, a: 0.18 - f * 0.05 }), lab: LAB9 }; }
      var L = []; [['avant', 'a'], ['pendant', 'p'], ['apres', 'r']].forEach(function (b) { (d[b[0]] || []).forEach(function (t, k) { if (pl(t)) L.push({ k: b[1] + k, b: b[0] }); }); }); var n = Math.max(1, L.length), g = [];
      for (var j = 0; j < 5; j++) for (var k = 0; k < n; k++) { var J = d.jours[j], ok = L[k] && J.c[L[k].k], gris = L[k] && L[k].b === 'pendant' && J.trade === 'non'; g.push(B((j - 2) * 2.3, 0.8 + (n - 1 - k) * (5.8 / n), 0, 1.9, 5 / n, 0.7, ok ? C.or2 : gris ? C.n : C.n2, ok ? 0.8 : 0.01)); }
      return { b: g, cam: cam(FACE, { x: ((q.tab.j || 0) - 2) * (i === 1 ? 1.2 : 0), a: 0.3 }), lab: ['LUN', 'MAR', 'MER', 'JEU', 'VEN'].map(function (t, j) { return { p: [(j - 2) * 2.3, 7.1, 0], t: t, f: i === 1 && j === (q.tab.j || 0) }; }) };
    },
    pause: { avant: /^avant\.0$/, titre: 'Petit et tenu bat parfait et abandonné', phrases: [
      ['Le lundi, on écrit une routine de quinze étapes. Elle est magnifique.', function () { return { b: F.grille(75, 15, { debout: 1, d: 1, e: 0.82, y: 1.2, c: C.n2 }, function (i) { return Math.floor(i / 15) === 0 ? { c: C.or2, l: 0.6 } : {}; }), cam: FACE }; }],
      ['Le mercredi, il n’en reste rien.', function () { return { b: F.grille(75, 15, { debout: 1, d: 1, e: 0.82, y: 1.2, c: C.n2 }, function (i) { return Math.floor(i / 15) === 0 || (Math.floor(i / 15) === 1 && i % 15 < 4) ? { c: C.or2, l: 0.4 } : { c: C.n2 }; }), cam: FACE, coup: 0.5 }; }],
      ['Quatre étapes, tenues tous les jours : voilà une routine.', function () { return { b: F.grille(20, 4, { debout: 1, d: 1.3, e: 1.1, y: 1, c: C.or2, l: 0.6 }), cam: FACE }; }],
      ['Et une étape, ça se coche. « Être concentré » ne se coche pas. « Téléphone dans une autre pièce », oui.', function () { return { b: cat([B(0, 3.2, 0, 4.4, 4.4, 1, C.or, 0.08)], [F.trait([-1.3, 3.1, 0.8], [-0.3, 2.1, 0.8], 0.5, C.v, 1.6), F.trait([-0.4, 2.1, 0.8], [1.6, 4.5, 0.8], 0.5, C.v, 1.6)]), cam: cam(FACE, { r: 15 }) }; }]] }
  };
  S['9-livrable'] = {
    amb: { ciel: '#6d6047', poudre: '#fff2d6', faisceau: 0.75, cielF: 0.3 }, mots: ['TA ROUTINE', 'OFFICIELLE'],
    scene: function (d, i, q) {
      var b = [], lab = [];
      if (i === 2) { var a = q.tab.w || 0, n = d.watch.length; d.watch.forEach(function (w, k) { var x = (k - (n - 1) / 2) * 2.2, on = pl(w.actif), h = on ? 2 + rempli(w, ['tendance', 'niveaux', 'sc1', 'sc1b']) * 0.8 : 0.8, act = k === a; b.push(B(x, h / 2, act ? 1 : 0, 1.6, h, 1.6, on ? (w.tendance === 'Haussière' ? C.v : w.tendance === 'Baissière' ? C.r : C.or) : C.n2, on ? (act ? 0.35 : 0.1) : 0)); if (on) lab.push({ p: [x, h + 0.7, act ? 1 : 0], t: court(w.actif, 8), f: act }); }); return { b: b, lab: lab, cam: cam(FACE, { x: (a - (n - 1) / 2) * 1.5, y: 2.6, r: 16, a: 0.3 }) }; }
      if (i === 3) { var tot = 0, x0 = -7; d.prep.forEach(function (p) { tot += nb(p.min) || 0; }); d.prep.forEach(function (p, k) { var m = nb(p.min) || 0, w = tot ? m / tot * 14 : 14 / d.prep.length; b.push(B(x0 + w / 2, 1.6 + (k % 2) * 0.5, 0, Math.max(0.1, w * 0.95), 2.4, 1.8, m ? C.or : C.n2, m ? 0.12 : 0)); if (m) lab.push({ p: [x0 + w / 2, 3.8 + (k % 2) * 0.5, 0], t: m + ' MIN' }); x0 += w; }); return { b: b, lab: lab, cam: cam(FACE, { y: 2.4 }) }; }
      if (i === 4) { d.garde.forEach(function (g, k) { var on = pl(g), z = (k - (d.garde.length - 1) / 2) * 1.5; b.push(B(0, 1.3, z * 2, 14, 0.3, 0.3, on ? C.or2 : C.n2, on ? 0.9 : 0)); for (var j = 0; j < 8; j++) b.push(B((j - 3.5) * 1.95, 0.65, z * 2, 0.24, 1.3, 0.24, on ? C.or : C.n2, 0.05)); }); return { b: b, cam: cam(FACE, { a: 0.6, e: 0.26, y: 1.2, r: 17 }) }; }
      return { b: trois(d, i === 1 ? 2 : 1), cam: cam(FACE, { y: 3.6, r: 17.5 }), lab: LAB9 };
    },
    pause: { avant: /watch\.0\.actif$/, titre: 'Suivre moins pour voir plus', phrases: [
      ['Trente actifs dans ta liste. Tu as l’impression de ne rien rater.', function () { return { b: F.grille(30, 10, { d: 1.5, e: 0.9, c: C.n2 }, function (i) { return { h: 1.2 + (i * 7 % 5) * 0.5, c: C.laiton }; }), cam: cam(HAUT, { r: 20, e: 0.35 }) }; }],
      ['En réalité, tu découvres les niveaux en même temps que le prix.', function () { return { b: cat(F.bougies(F.serie(18, 'Cassure', 7), { dx: 0.7, y: 0.6 }), [F.niveau(4.2, { l: 15, lum: 0.1, c: C.n2 })]), cam: FACE, coup: 0.4 }; }],
      ['Avec cinq actifs, tu sais avant lui où ça se joue.', function () { return { b: F.grille(5, 5, { d: 2.6, e: 1.7, c: C.or, l: 0.12 }, function (i) { return { h: [3, 5, 4, 6, 3.6][i] }; }), cam: cam(FACE, { y: 2.8, a: 0.35 }) }; }],
      ['Une watchlist courte n’est pas un manque d’opportunités. C’est de l’avance.', function () { return { b: F.mots(['5 ACTIFS', 'CONNUS PAR CŒUR'], { h: 1.6, y: 3.7, max: 13 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }]] }
  };

  /* ================= SEMAINE 10 ================= */
  S['10-defi'] = {
    amb: { ciel: '#8c2c0c', poudre: '#ff9a52', faisceau: 0.35, cielF: 0.42, taille: 1.4 }, mots: ['TROUVE', 'LE PREMIER', 'DOMINO'],
    scene: function (d, i, q) {
      var b = [], lab = [], k;
      if (i === 0) { var a = q.tab.c || 0; d.chaines.forEach(function (c, j) { var P = [pl(c.decl), pl(c.physique) || pl(c.mental), pl(c.decision), pl(c.cout)], tout = P.every(Boolean); P.forEach(function (on, m) { for (var r = 0; r < 3; r++) { var n = m * 3 + r, x = (n - 5.5) * 1.15; b.push(B(x + (tout ? 0.9 : 0), tout ? 0.95 : 1.4, (j - 1) * -4 + (a - 1) * 0, 0.34, 2.8, 1.9, on ? [C.or2, C.or, C.braise, C.r][m] : C.n2, on ? (j === a ? 0.5 : 0.12) : 0, { r: [0, 0, tout ? -0.95 : 0] })); } }); }); return { b: b, cam: cam(FACE, { z: (a - 1) * -4, y: 1.6, r: 15, e: 0.22, a: 0.36 }), lab: ['DÉCLENCHEUR', 'SIGNAUX', 'DÉCISION', 'COÛT'].map(function (t, m) { return { p: [(m * 3 - 4.5) * 1.15, 3.6, (a - 1) * -4], t: t, c: m === 3 ? 'r' : '' }; }) }; }
      if (i === 1) { d.temp.forEach(function (t, j) { [['avant', -0.55], ['apres', 0.55]].forEach(function (p) { var v = nb(t[p[0]]) || 0; for (k = 0; k < 5; k++) b.push(B((j - 2) * 2.9 + p[1], 0.7 + k * 1.1, 0, 0.9, 0.96, 0.9, k < v ? [C.bleu, C.v, C.or2, C.braise, C.r][k] : C.n2, k < v ? 0.7 : 0)); }); lab.push({ p: [(j - 2) * 2.9, 6.6, 0], t: 'SÉANCE ' + (j + 1) }); }); return { b: b, lab: lab, cam: cam(FACE, { a: 0.3 }) }; }
      if (i === 2) { var w = nb(d.wr), n = 100, R = U.alea(21), best = 0, cur = 0, fin = 0, res = []; for (k = 0; k < n; k++) { var g = R() * 100 < (w == null ? 50 : w); res.push(g); cur = g ? 0 : cur + 1; if (cur > best) { best = cur; fin = k; } } return { b: F.grille(100, 20, { debout: 1, d: 0.82, e: 0.68, y: 1.4 }, function (j) { var s = j <= fin && j > fin - best; return res[j] ? { c: C.v, l: 0.12 } : { c: C.r, l: s ? 1.6 : 0.1, p: s ? 1.4 : 0.4 }; }), cam: FACE, lab: w == null ? [] : [{ p: [0, 6.3, 0], t: 'EXEMPLE TIRÉ AU SORT : ' + best + ' PERTES D’AFFILÉE', c: 'r' }] }; }
      d.signaux.forEach(function (s, j) { var N = d.signaux.length, on = pl(s), t = N > 1 ? j / (N - 1) : 0, co = t < 0.34 ? C.or2 : t < 0.67 ? C.braise : C.r; b = b.concat(F.anneau(22, 0.9 + t * 0.5, { x: (j - (N - 1) / 2) * 3.6, y: 3, e: 0.34, c: on ? co : C.n2, l: on ? 1.4 : 0.01, tour: 0.3 + t }), [B((j - (N - 1) / 2) * 3.6, 3, 0, 0.7, 0.7, 0.7, on ? co : C.n2, on ? 1.6 : 0)]); }); return { b: b, cam: cam(FACE, { y: 3 }) };
    },
    pause: { avant: /^wr$/, titre: 'Une série noire n’est pas une anomalie', phrases: [
      ['Une méthode qui gagne une fois sur deux. Cent trades, tirés au hasard.', function () { return { b: F.grille(100, 20, { debout: 1, d: 0.82, e: 0.68, y: 1.4 }, function (j) { return ((j * 7919) % 101) % 2 ? { c: C.v, l: 0.2 } : { c: C.r, l: 0.2 }; }), cam: FACE }; }],
      ['Quelle est la chance de voir au moins cinq pertes d’affilée quelque part ? Environ 80 %.', function () { return { b: F.grille(100, 20, { debout: 1, d: 0.82, e: 0.68, y: 1.4 }, function (j) { return j >= 47 && j < 52 ? { c: C.r, l: 2, p: 1.8 } : { c: C.n2 }; }), cam: FACE, coup: 0.7, lab: [{ p: [0, 6.3, 0], t: '5 D’AFFILÉE : ENVIRON 8 FOIS SUR 10', c: 'r', f: 1 }] }; }],
      ['Et la méthode n’a rien perdu de sa valeur. C’est juste le hasard qui fait des paquets.', function () { return { b: F.grille(100, 20, { debout: 1, d: 0.82, e: 0.68, y: 1.4 }, function (j) { return ((j * 7919) % 101) % 2 ? { c: C.v, l: 0.4 } : { c: C.n2 }; }), cam: FACE }; }],
      ['Le trader surpris change de méthode, double sa taille, se venge. Le trader prévenu attend.', function () { return { b: cat([B(-4, 2.6, 0, 1.8, 5, 1.8, C.r, 0.5, { r: [0, 0, 0.4] })], [B(4, 2.6, 0, 1.8, 5, 1.8, C.or, 0.12)]), cam: FACE, lab: [{ p: [-4.6, 6.2, 0], t: 'SURPRIS', c: 'r' }, { p: [4, 6.2, 0], t: 'PRÉVENU' }] }; }],
      ['Calcule ta série normale maintenant, au calme. Tu la reconnaîtras quand elle viendra.', function () { return { b: F.mots(['ELLE VIENDRA.', 'TU LE SAIS.'], { h: 1.5, y: 3.7, max: 13 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }]] }
  };
  S['10-livrable'] = {
    amb: { ciel: '#8c2c0c', poudre: '#ff9a52', faisceau: 0.4, cielF: 0.42, taille: 1.3 }, mots: ['AU SEUIL', 'ÇA COUPE'],
    scene: function (d, i, q) {
      var b = [], lab = [], k;
      if (i === 0) { [pl(d.perte), pl(d.consec) && pl(d.pause), pl(d.maxTrades)].forEach(function (on, j) { var x = (j - 1) * 4.6; b.push(B(x, 2.8, -0.3, 2.8, 5, 0.6, C.n2, 0.02), B(x, on ? 3.8 : 1.9, 0.5, 0.8, 2.2, 0.9, on ? C.or2 : C.laiton, on ? 0.6 : 0.03, { r: [on ? -0.35 : 0.35, 0, 0] })); b = b.concat(F.cadre(x, 2.8, 0.05, 2.8, 5, on ? C.or2 : C.laiton, on ? 0.9 : 0.05, 0.14)); lab.push({ p: [x, 6, 0], t: [d.perte ? '−' + String(d.perte).replace('-', '') + ' ' + d.perteU : 'PERTE DU JOUR', d.consec ? d.consec + ' PERTES' : 'D’AFFILÉE', d.maxTrades ? d.maxTrades + ' TRADES MAX' : 'TRADES MAX'][j] }); }); return { b: b, lab: lab, cam: cam(FACE, { y: 3 }) }; }
      if (i === 1) { var l = d.etats.filter(pl).length + d.signaux.filter(pl).length; for (k = 0; k < 8; k++) b.push(B((k - 3.5) * 1.6, 1 + k * 0.22, 0, 1.2, 2 + k * 0.44, 1.2, k < l ? [C.or2, C.or2, C.or, C.braise, C.braise, C.r, C.r, C.r][k] : C.n2, k < l ? 0.6 : 0)); if (d.reaction) b = b.concat(F.anneau(36, 6.8, { plat: 1, y: 0.2, e: 0.2, h: 0.2, c: C.or2, l: 1.3, tour: 0.2 })); return { b: b, cam: cam(FACE, { a: 0.35, y: 2.4 }) }; }
      if (i === 2) { var re = parseInt(d.reduc, 10) || 0; for (k = 0; k < 9; k++) { var h = k < 3 ? 5 : k < 6 ? 5 * (1 - re / 100) : 5; b.push(B((k - 4) * 1.7, h / 2, 0, 1.3, h, 1.3, k < 3 ? C.r : k < 6 ? (re ? C.braise : C.n2) : pl(d.retour) ? C.v : C.n2, k < 3 ? 0.15 : 0.25)); } return { b: b, cam: cam(FACE, { a: 0.3, y: 2.6 }), lab: [{ p: [-5.1, 5.9, 0], t: 'SÉRIE NOIRE', c: 'r' }, { p: [0, 5.9, 0], t: re ? 'TAILLE −' + re + ' %' : 'RÉDUCTION' }, { p: [5.1, 5.9, 0], t: 'RETOUR', c: 'v' }] }; }
      return { b: cat([B(0, 3.4, -0.3, 9.4, 6, 0.5, C.n2, 0.03)], F.cadre(0, 3.4, 0, 9.4, 6, C.or, 0.15, 0.26), [0, 1, 2, 3].map(function (j) { return B(-1, 5.4 - j * 0.75, 0.05, 6 - j * 0.6, 0.2, 0.2, C.or2, 0.5); }), pl(d.nom) ? F.mot(court(d.nom, 16), { y: 1.6, z: 0.2, h: 0.95, max: 7, c: C.or2, l: 1 }) : null), cam: cam(FACE, { y: 3.4, r: 15 }) };
    },
    pause: { avant: /^perte$/, titre: 'Au moment où tu en as besoin, il est trop tard pour l’écrire', phrases: [
      ['Troisième perte de la soirée. Ta main est déjà sur la souris.', function () { return { b: [0, 1, 2].map(function (k) { return B((k - 1) * 3.4, 2.4, 0, 1.4, 4.2 + k, 1.4, C.r, 0.3 + k * 0.4); }), cam: FACE }; }],
      ['À cet instant, tu trouveras toujours une bonne raison de continuer.', function () { return { b: F.mot('ENCORE UN', { y: 3.6, h: 2, max: 13, c: C.r, l: 0.5 }), cam: cam(FACE, { r: 16, a: 0.1 }), coup: 0.5 }; }],
      ['Dans une maison, un disjoncteur ne réfléchit pas. Il ne demande pas si tu es sûr. Il coupe.', function () { return { b: cat([B(0, 3, -0.3, 4.4, 6, 0.8, C.n2, 0.02), B(0, 1.9, 0.6, 1.2, 2.6, 1.2, C.laiton, 0.03, { r: [0.4, 0, 0] })], F.cadre(0, 3, 0.2, 4.4, 6, C.laiton, 0.06, 0.2)), cam: cam(FACE, { y: 3, r: 14 }), coup: 1 }; }],
      ['Ta règle, c’est toi au calme qui protèges toi en colère.', function () { return { b: cat(F.pion(-3.4, 0, 3.2, C.or, 0.2), F.pion(3.4, 0, 3.2, C.r, 0.6), [B(0, 2.6, 0, 0.4, 5.2, 4, C.or2, 0.5)]), cam: cam(FACE, { y: 2.6 }), lab: [{ p: [-3.4, 4.8, 0], t: 'TOI, AU CALME' }, { p: [3.4, 4.8, 0], t: 'TOI, EN TILT', c: 'r' }] }; }]] }
  };

  /* ================= SEMAINE 11 ================= */
  function barresR(tr, o) { o = o || {}; var t = tr.filter(function (x) { return nb(x.r) != null; }).slice(-60), n = Math.max(t.length, 1), dx = Math.min(1.1, 15 / n), b = []; t.forEach(function (x, k) { var r = U.borne(nb(x.r), -3, 5), h = Math.max(0.08, Math.abs(r) * 0.85); b.push(B((k - (n - 1) / 2) * dx, 3 + Math.sign(r || 1) * h / 2, 0, dx * 0.74, h, dx * 0.74, r > 0 ? C.v : C.r, 0.25)); }); b.push(F.niveau(3, { l: 16.5 })); return b; }
  function equite(tr, ri, o) { var t = tr.filter(function (x) { return nb(x.r) != null; }).slice(-80), e = 0, l = [0]; t.forEach(function (x) { e += nb(x.r) * ri; l.push(e); }); var n = l.length; return { f: e, b: F.courbe(function (u) { var x = u * (n - 1), k = Math.min(n - 1, Math.floor(x)), v = l[k] + ((l[Math.min(n - 1, k + 1)] || 0) - l[k]) * (x - k); return [(u - 0.5) * 14, 3.6 + U.borne(v, -12, 12) * 0.28, o.z || 0]; }, 46, { c: o.c, lum: o.lum || 1.2, e: 0.16, p: 0.8 }) }; }
  S['11-defi'] = {
    amb: { ciel: '#3a2a7a', poudre: '#d9ccff', faisceau: 0.5 }, mots: ['TES TRADES', 'LEURS RÈGLES'],
    scene: function (d, i, q) {
      var ok = d.trades.filter(function (t) { return nb(t.r) != null; }), O = nb(d.obj) || 10, TT = nb(d.total) || 10, ri = nb(d.risque) || 1, lab = [];
      if (i === 0) return { b: ok.length ? barresR(d.trades) : F.mots(['TES TRADES', 'EN R'], { h: 1.6, y: 3.6, max: 13 }), cam: FACE };
      var b = [F.niveau(3.6 + Math.min(12, O) * 0.28, { l: 15, c: C.v, p: 1, lum: 0.6 }), F.niveau(3.6 - Math.min(12, TT) * 0.28, { l: 15, c: C.r, p: 1, lum: 0.6 }), F.niveau(3.6, { l: 16, lum: 0.2, c: C.laiton })]; lab.push({ p: [6.6, 4.1 + Math.min(12, O) * 0.28, 0], t: 'OBJECTIF +' + K().fr(O, 1) + ' %', c: 'v' }, { p: [6.6, 3 - Math.min(12, TT) * 0.28, 0], t: 'LIMITE −' + K().fr(TT, 1) + ' %', c: 'r' });
      if (i >= 2 && ok.length > 1) { b = b.concat(equite(d.trades, 0.5, { c: C.bleu, z: -0.8, lum: 0.9 }).b, equite(d.trades, ri, { c: C.or2, z: 0.6, lum: 1.5 }).b); } else if (i === 1) { var js = nb(d.jour) || 5, m = Math.max(1, Math.floor(js / ri + 1e-6)), k; for (k = 0; k < Math.min(m, 20); k++) b.push(B(-6.5 + k * Math.min(1.2, 13 / m), 3.6 - (k + 0.5) * ri * 0.28, 0, Math.min(1.05, 12 / m), Math.max(0.06, ri * 0.26), 1.2, C.r, 0.6)); lab.push({ p: [0, 7.6, 0], t: m + ' PERTES D’AFFILÉE DANS LA JOURNÉE, ET C’EST FINI' }); }
      return { b: b, lab: lab, cam: cam(FACE, { y: 3.6, r: 18.5 }) };
    },
    pause: { avant: /^risque$|^jour$/, titre: 'Ton vrai budget, c’est la limite', phrases: [
      ['Un compte de 100 000. Ça a l’air grand.', function () { return { b: F.mot('100 000', { y: 3.6, h: 2.4, max: 14 }), cam: cam(FACE, { r: 17, a: 0.1 }) }; }],
      ['Mais si la perte totale maximale est de 10 %, tu ne disposes pas de 100 000. Tu disposes de 10 000.', function () { return { b: F.grille(100, 10, { d: 1.02, e: 0.84, h: 0.46 }, function (i) { return i >= 90 ? { c: C.or2, l: 0.9, y: 0.9 } : { c: C.n2 }; }), cam: HAUT, coup: 0.6 }; }],
      ['À 1 % de risque, dix pertes te séparent de la sortie. À 0,5 %, vingt.', function () { var b = [], k; for (k = 0; k < 10; k++) b.push(B(-7 + k * 0.72, 6.4 - k * 0.6, 0, 0.66, 0.56, 1.4, C.r, 0.5)); for (k = 0; k < 20; k++) b.push(B(0.6 + k * 0.36, 6.4 - k * 0.3, 0, 0.32, 0.27, 1.4, C.or, 0.3)); b.push(F.niveau(0.45, { l: 17, c: C.r })); return { b: b, cam: FACE, lab: [{ p: [-4, 7.3, 0], t: '1 % · 10 PERTES', c: 'r' }, { p: [4, 7.3, 0], t: '0,5 % · 20 PERTES' }] }; }],
      ['La même méthode, le même marché. Deux fois plus de temps pour qu’elle s’exprime.', function () { return { b: F.mots(['LE TEMPS', 'S’ACHÈTE EN RISQUE'], { h: 1.5, y: 3.7, max: 13 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }]] }
  };
  S['11-livrable'] = {
    amb: { ciel: '#3a2a7a', poudre: '#d9ccff', faisceau: 0.55 }, mots: ['TES CHIFFRES', 'SANS FARD'],
    scene: function (d, i, q) {
      var tr = (d.trades || []).concat(d.avecBt ? d.bt || [] : []), n = tr.length, b = [];
      if (i === 0 || i === 2) return { b: F.grille(100, 20, { debout: 1, d: 0.8, e: 0.64, y: 1.4 }, function (j) { return j < n ? { c: n < 30 ? C.r : C.or, l: 0.35 } : { c: C.n2 }; }), cam: FACE, lab: [{ p: [0, 6.3, 0], t: n + ' TRADE' + (n > 1 ? 'S' : ''), c: n < 30 ? 'r' : '', f: 1 }, { p: [-2, 0.4, 1], t: n < 30 ? 'VISE AU MOINS 30' : 'ÉCHANTILLON INDICATIF' }] };
      if (i === 1) return { b: n ? barresR(tr) : F.mots(['TON', 'ESPÉRANCE'], { h: 1.7, y: 3.6, max: 13 }), cam: FACE };
      return { b: cat(F.porte(-4.6, 0, d.decision === 'demo', C.or2), F.porte(0, 0, d.decision === 'petit', C.or2), F.porte(4.6, 0, d.decision === 'challenge', C.or2)), cam: cam(FACE, { y: 2.6, r: 17 }), lab: [{ p: [-4.6, 5.3, 0], t: 'DÉMO', f: d.decision === 'demo' }, { p: [0, 5.3, 0], t: 'PETIT COMPTE', f: d.decision === 'petit' }, { p: [4.6, 5.3, 0], t: 'CHALLENGE', f: d.decision === 'challenge' }] };
    },
    pause: { avant: /verifie|^lecture$/, titre: 'Gagner souvent ne veut pas dire gagner', phrases: [
      ['Un trader gagne 7 fois sur 10. Un autre, 4 fois sur 10. Lequel choisis-tu ?', function () { return { b: cat(F.grille(10, 5, { debout: 1, x: -4.4, d: 1.1, e: 0.9, y: 2.6 }, function (i) { return i < 7 ? { c: C.v, l: 0.3 } : { c: C.r, l: 0.3 }; }), F.grille(10, 5, { debout: 1, x: 4.4, d: 1.1, e: 0.9, y: 2.6 }, function (i) { return i < 4 ? { c: C.v, l: 0.3 } : { c: C.r, l: 0.3 }; })), cam: FACE, lab: [{ p: [-4.4, 5.4, 0], t: '70 %' }, { p: [4.4, 5.4, 0], t: '40 %' }] }; }],
      ['Le premier gagne 0,3 R quand il a raison, et perd 1 R quand il a tort.', function () { return { b: [B(-5.4, 0.75, 0, 1.6, 0.9, 1.6, C.v, 0.4), B(-3.2, 1.8, 0, 1.6, 3, 1.6, C.r, 0.4)], cam: cam(FACE, { x: -2, r: 16 }), lab: [{ p: [-5.4, 1.9, 0], t: '+0,3 R', c: 'v' }, { p: [-3.2, 4, 0], t: '−1 R', c: 'r' }] }; }],
      ['Le second gagne 2 R, et perd 1 R.', function () { return { b: [B(3.2, 3.3, 0, 1.6, 6, 1.6, C.v, 0.4), B(5.4, 1.8, 0, 1.6, 3, 1.6, C.r, 0.4)], cam: cam(FACE, { x: 2, r: 16 }), lab: [{ p: [3.2, 7, 0], t: '+2 R', c: 'v' }, { p: [5.4, 4, 0], t: '−1 R', c: 'r' }] }; }],
      ['Par trade, en moyenne : −0,09 R pour le premier. +0,2 R pour le second.', function () { return { b: cat(F.mot('−0,09 R', { x: -4.4, y: 3.6, h: 1.3, max: 6.6, c: C.r, l: 0.4 }), F.mot('+0,2 R', { x: 4.4, y: 3.6, h: 1.3, max: 6.6, c: C.v, l: 0.4 })), cam: cam(FACE, { a: 0.05 }), coup: 0.8 }; }],
      ['C’est ça, l’espérance. Le seul chiffre qui mélange combien de fois, et combien.', function () { return { b: F.mot('L’ESPÉRANCE', { y: 3.6, h: 2, max: 14 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }]] }
  };

  /* ================= SEMAINE 12 ================= */
  S['12-defi'] = {
    amb: { ciel: '#a3741f', poudre: '#ffe9b8', faisceau: 0.8 }, mots: ['UN TRADE', 'DE A À Z'],
    scene: function (d, i, q) {
      var et = window.TFD_FORMS['12-defi'].etapes, idx = [], n = 0; for (var k = 0; k < 5; k++) { var x = 0; try { x = et[k].fait(d); } catch (e) {} if (x > 0.99) n++; idx[k * 2] = x; idx[k * 2 + 1] = x; }
      if (i === 2 && !est(q, /lien|avant|invalid/)) { var p = d.plan, z = rr(p.entree, p.stop, p.objectif); return { b: cat(F.bougies(F.serie(13, p.sens === 'Vente' ? 'Sommet' : 'Creux', 9), { x: z ? -5.4 : 0, dx: 0.52, y: 0.5, e: 1.05 }), z && z.b), cam: FACE, lab: z ? [{ p: [6, z.ys, 0], t: 'STOP ' + p.stop, c: 'r' }].concat(z.r ? [{ p: [1.6, (z.ye + z.yo) / 2, 0.6], t: 'RATIO ' + K().fr(z.r, 1), f: 1 }] : []) : [] }; }
      if (i === 1) { var o = Math.max(1, d.crit.filter(pl).length), b = []; for (k = 0; k < o; k++) { var on = !!d.c[k]; b = b.concat(F.anneauX((k - (o - 1) / 2) * 2.2, 2.7, 4.6, 3.4, on ? C.v : C.n2, on ? 1 : 0.02, 0.2)); } return { b: b, cam: cam(FACE, { a: 0.5, y: 2.6 }) }; }
      return { b: F.montre({ y: 5, r: 4.2, rubis: n, index: idx, heure: -0.9 + n * 0.5, minute: 1 + n * 1.2 }), cam: cam(FACE, { y: 4.8, r: 17.5, a: 0.3 - i * 0.12, e: 0.04 }) };
    },
    pause: { avant: /^exec\.mode$|^deb\.respecte$/, titre: 'Le trade parfait peut perdre', phrases: [
      ['Il y a douze semaines, tu aurais jugé ce trade à son résultat.', function () { return { b: F.mot('GAIN ? PERTE ?', { y: 3.6, h: 1.7, max: 13, c: C.n2, l: 0.03 }), cam: cam(FACE, { r: 16, a: 0.1 }) }; }],
      ['Aujourd’hui, tu peux dire s’il était bon avant même de savoir s’il gagne.', function () { return { b: F.montre({ y: 5, r: 4, rubis: 5, index: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] }), cam: cam(FACE, { y: 5, r: 16, e: 0.04 }) }; }],
      ['Préparé. Vérifié. Calculé. Exécuté comme écrit.', function () { return { b: F.mots(['PRÉPARÉ', 'VÉRIFIÉ', 'CALCULÉ', 'EXÉCUTÉ'], { h: 1, y: 3.8, max: 12 }), cam: cam(FACE, { r: 16, a: 0.12 }) }; }],
      ['Si ces quatre cases sont cochées, ton travail est fait. Le reste appartient au marché.', function () { return { b: F.grille(4, 4, { debout: 1, d: 2.8, e: 2.2, y: 2.6, c: C.or2, l: 0.6 }), cam: FACE }; }]] }
  };
  S['12-livrable'] = {
    amb: { ciel: '#a3741f', poudre: '#ffe9b8', faisceau: 0.9 }, mots: ['LE CHEMIN', 'PARCOURU'],
    scene: function (d, i, q) {
      var CR = ['technique', 'risque', 'discipline', 'emotions', 'regularite', 'journal'], b = [], lab = [], k;
      if (i === 0) { var g = function (o, z, c, l) { CR.forEach(function (cr, j) { var v = nb((o || {})[cr]) || 0, a = j / 6 * TAU, w = nb((o || {})[CR[(j + 1) % 6]]) || 0, a2 = (j + 1) / 6 * TAU; if (v) b.push(B(Math.sin(a) * v * 0.78, 4.2 + Math.cos(a) * v * 0.78, z, 0.4, 0.4, 0.4, c, l * 1.4)); if (v && w) b.push(F.trait([Math.sin(a) * v * 0.78, 4.2 + Math.cos(a) * v * 0.78, z], [Math.sin(a2) * w * 0.78, 4.2 + Math.cos(a2) * w * 0.78, z], 0.16, c, l)); }); }; for (k = 1; k <= 5; k++) b = b.concat(F.anneau(24, k * 0.78, { y: 4.2, z: -0.5, e: 0.03, c: C.laiton, l: 0.15 })); g(d.g.depart, -0.1, C.bleu, 0.7); g(d.g.sortie, 0.4, C.or2, 1.4); CR.forEach(function (c, j) { var a = j / 6 * TAU; lab.push({ p: [Math.sin(a) * 5, 4.2 + Math.cos(a) * 4.7, 0], t: ['TECHNIQUE', 'RISQUE', 'DISCIPLINE', 'ÉMOTIONS', 'RÉGULARITÉ', 'JOURNAL'][j] }); }); return { b: b, lab: lab, cam: cam(FACE, { y: 4.2, r: 17, e: 0.04 }) }; }
      if (i === 1) { var t = ['change', 'pas', 'comprends'], a = t.map(function (x) { return est(q, new RegExp('bilan\\.' + x)); }).indexOf(true); return { b: plaques(t.map(function (x) { return d.bilan[x]; }), 6, { act: a, l: 4 }), cam: cam(FACE, { x: a < 0 ? 0 : (a - 1) * 2.6, r: 17 }) }; }
      var A = d.a, ok = [pl(A.phrase), pl(A.cadre), pl(A.mode), A.obj.some(pl), A.routine, A.tableau, A.coupe, pl(A.entrainement), pl(A.j30) || pl(A.j90), pl(A.derape), A.equilibre, pl(A.nom)].map(function (x) { return x ? 1 : 0; }); if (i === 2) return { b: cat([B(0, 3.4, -0.3, 8, 6, 0.6, C.n2, 0.02)], F.cadre(0, 3.4, 0, 8, 6, d.plan.nettoye ? C.or2 : C.laiton, d.plan.nettoye ? 1 : 0.05, 0.24), [0, 1, 2, 3, 4, 5].map(function (j) { var o = j < Math.min(6, lg(d.plan.retire) * 2); return B(-0.4, 5.6 - j * 0.82, 0.1, o ? 6 : 5, 0.24, 0.2, o ? C.or2 : C.n2, o ? 0.7 : 0.02); })), cam: cam(FACE, { y: 3.4, r: 15.5 }) };
      if (i === 4 && est(q, /a\.nom|a\.date/) && pl(A.nom)) return { b: cat(F.mot(court(A.nom, 16), { y: 4, h: 1.7, max: 13, c: C.or2, l: 0.7 }), [B(0, 2.4, 0, 10, 0.1, 0.4, C.or2, 1.2)], F.sceau(0, 1.2, 0.6, 0.8)), cam: cam(FACE, { r: 18, a: 0.1 }) };
      return { b: F.montre({ y: 5, r: 4.2, index: ok, rubis: Math.round(ok.reduce(function (x, y) { return x + y; }, 0) / 12 * 5) }), cam: cam(FACE, { y: 4.9, r: 17, a: i === 3 ? 0.25 : -0.2, e: 0.04 }) };
    },
    pause: { avant: /^a\.nom$/, titre: 'Lundi matin, personne ne te demandera rien', phrases: [
      ['Pendant douze semaines, il y a eu une date limite, une note, un retour.', function () { return { b: F.anneau(12, 3.4, { y: 3.8, e: 1.1, c: C.or2, l: 0.6 }), cam: FACE }; }],
      ['La semaine prochaine, il n’y a plus que toi.', function () { return { b: F.pion(0, 0, 2.4, C.or2, 0.4), cam: cam(FACE, { y: 1.6, r: 13 }), coup: 0.6 }; }],
      ['Alors ce plan, tu ne l’écris pas pour moi. Tu l’écris pour le trader que tu seras dans trois mois, un soir de doute.', function () { var b = []; for (var k = 0; k < 90; k++) b.push(B((k - 44.5) * 0.17, 1.2 + k * 0.045, 0, 0.13, 0.5, 0.9, k % 30 === 29 ? C.or2 : C.or, k % 30 === 29 ? 2.4 : 0.1)); return { b: b, cam: cam(FACE, { a: 0.4 }), lab: [{ p: [-2.6, 3.8, 0], t: 'J+30' }, { p: [2.5, 5.2, 0], t: 'J+60' }, { p: [7.6, 6.4, 0], t: 'J+90' }] }; }],
      ['Signe-le comme un vrai engagement. C’en est un.', function () { return { b: F.sceau(0, 3.6, 0, 3), cam: cam(FACE, { r: 14 }), coup: 0.7 }; }]] }
  };
})(window.TFI);
/* Trading Family · Défis et livrables en immersion
   5/5 · Le déroulé : le cadran des 12 semaines, les ouvertures, une question à la fois, les pauses, le sceau.
   Les formulaires, les calculs et l'enregistrement restent ceux de l'appli (TFD_FORMS, TFD_CORE) : rien ne change pour la Table du coach. */
(function (T) {
  'use strict';
  var M = T.M, F = T.F, C = T.C, U = T.U, Son = T.Son, SC = T.SCENES, PI = Math.PI, TAU = PI * 2;
  var K, S, TFD0, D = {}, E = { phase: '', i: 0, q: 0, qs: [], vue: null, cle: '', jauges: [], file: [] }, minuteries = [], labs = [];
  var COURT = { 1: 'Lecture', 2: 'Risque', 3: 'Psychologie', 4: 'Actualité', 5: 'Confluence', 6: 'Liquidité', 7: 'Biais', 8: 'Émotions', 9: 'Routines', 10: 'Tilt', 11: 'Prop firm', 12: 'Autonomie' };
  var PAL = [['I', 'Fondations', 1, 2], ['II', 'Stratège', 3, 6], ['III', 'Mental d’acier', 7, 10], ['IV', 'Trader autonome', 11, 12]];
  var NOM = { defi: 'Le défi', livrable: 'Le livrable' };
  var $ = function (id) { return document.getElementById(id); };
  var P = function () { return window.TFJ_PONT; };
  function esc(s) { return K.esc(s); }
  function cle(s, v) { return s + '-' + v; }
  function item(s, v) { return S.items[cle(s, v)] || { semaine: s, volet: v, statut: '', donnees: null }; }
  function fige(it) { return it.statut === 'envoye' || it.statut === 'corrige'; }
  /* dans une leçon, le cadre n'a pas de stockage durable : les repères passent aussi par la leçon (window.TFI_PONT, posé par le chargeur) */
  var PONT = window.TFI_PONT = window.TFI_PONT || { ok: false, prefs: {} };
  function memo(k, v) {
    if (v === undefined) { if (k in PONT.prefs) return PONT.prefs[k]; try { return JSON.parse(localStorage.getItem('tfi_' + k) || 'null'); } catch (e) { return null; } }
    PONT.prefs[k] = v; try { localStorage.setItem('tfi_' + k, JSON.stringify(v)); } catch (e) {} if (PONT.garder) PONT.garder();
  }
  Son.retenir = function (on) { PONT.prefs.son = on ? 1 : 0; if (PONT.garder) PONT.garder(); };
  function apres(ms, f) { var id = setTimeout(function () { minuteries = minuteries.filter(function (x) { return x !== id; }); f(); }, M.sobre ? Math.min(ms, 500) : ms); minuteries.push(id); return id; }
  function annuler() { minuteries.forEach(clearTimeout); minuteries = []; }
  function vibre(n) { try { if (navigator.vibrate) navigator.vibrate(n); } catch (e) {} }

  /* ---------- données : même logique que la version classique ---------- */
  function donneesDe(s, v) { var f = window.TFD_FORMS[cle(s, v)], it = item(s, v); if (!f) return {}; var b = f.init(); b = it.donnees ? window.TFD_FUSION(b, it.donnees) : b; if (s === 12 && v === 'livrable' && !fige(it)) reporterGrilles(b); return b; }
  var G_MOM = ['depart', 'p1', 'p2', 'p3', 'sortie'], G_CRI = ['technique', 'risque', 'discipline', 'emotions', 'regularite', 'journal'];
  function reporterGrilles(d) {
    if (!d || !d.g || !Array.isArray(S.grilles) || !S.grilles.length) return false;
    var par = {}, fait = false; S.grilles.forEach(function (g) { var k = G_MOM[g.m]; if (k && (!par[k] || String(g.date) >= String(par[k].date))) par[k] = g; });
    var vide = function (k) { var o = d.g[k] || {}; return !G_CRI.some(function (c) { return o[c] != null && o[c] !== ''; }); };
    var mettre = function (k) { if (!par[k] || !vide(k)) return; d.g[k] = {}; G_CRI.forEach(function (c, i) { d.g[k][c] = String(par[k].s[i]); }); if (/^p\d$/.test(k)) d.paliers = true; fait = true; };
    mettre('sortie');
    if (G_CRI.every(function (c) { var v = (d.g.sortie || {})[c]; return v != null && v !== ''; })) ['depart', 'p1', 'p2', 'p3'].forEach(mettre);
    return fait;
  }
  function jaugesDe(s, v, d) { var f = window.TFD_FORMS[cle(s, v)]; return f.jauges.map(function (fn) { try { return Math.max(0, Math.min(1, fn(d) || 0)); } catch (e) { return 0; } }); }
  function progresDe(s, v, d) { var cr = window.TFD_SEMAINES[s][v].criteres, j = jaugesDe(s, v, d || donneesDe(s, v)), t = 0, p = 0; cr.forEach(function (c, i) { t += c.p; p += (j[i] || 0) * c.p; }); return t ? p / t : 0; }
  function faitDe(i) { try { return Math.max(0, Math.min(1, E.form.etapes[i].fait(E.vue.d) || 0)); } catch (e) { return 0; } }
  function etatSauve(t) { S.etatSauve = t; if (D.sauve) D.sauve.textContent = t; }
  function auChangement(vue, structurel) {
    var k = cle(vue.s, vue.v), it = S.items[k] || (S.items[k] = { semaine: vue.s, volet: vue.v, statut: 'brouillon' }); if (!it.statut) it.statut = 'brouillon';
    var rep = vue.s === 12 && vue.v === 'livrable' && reporterGrilles(vue.d);
    it.donnees = K.copie(vue.d); it.sale = true; etatSauve('enregistrement…'); clearTimeout(S.timer); S.timer = setTimeout(sauver, structurel ? 500 : 1200);
    majAvance(); if (rep) setTimeout(function () { vue.rendre(); }, 0);
  }
  function sauver() {
    clearTimeout(S.timer); var l = Object.keys(S.items).filter(function (k) { return S.items[k].sale; }); if (!l.length) return Promise.resolve(true);
    if (S.enCours) { S.timer = setTimeout(sauver, 800); return Promise.resolve(true); }
    var it = S.items[l[0]]; it.sale = false; S.enCours = true; etatSauve('enregistrement…');
    return P().api('defiSauver', { jeton: P().jeton(), semaine: it.semaine, volet: it.volet, donnees: it.donnees }).then(function (r) {
      S.enCours = false; if (!r.ok) { it.sale = true; etatSauve('nouvel essai…'); if (r.code === 'session') P().toast(r.erreur, true); else S.timer = setTimeout(sauver, 6000); return false; }
      it.maj = r.maj || K.maintenant(); if (r.statut) it.statut = r.statut; var d = new Date(it.maj); etatSauve('enregistré ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'));
      return Object.keys(S.items).some(function (x) { return S.items[x].sale; }) ? sauver() : true;
    });
  }

  /* ---------- la page ---------- */
  var ICO = {
    retour: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>', menu: '<svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h11"/></svg>', x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    son: '<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10z"/><path class="on" d="M16.5 9a4.2 4.2 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/><path class="off" d="M17 9.5l5 5M22 9.5l-5 5"/></svg>', ok: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', oeil: '<svg viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>'
  };
  function construirePage() {
    var d = document.createElement('div'); d.id = 'tfi';
    d.innerHTML = '<canvas id="tfi-gl" aria-hidden="true"></canvas><div id="tfi-labs" aria-hidden="true"></div><div id="tfi-voile" aria-hidden="true"></div>' +
      '<header id="tfi-haut"><button type="button" class="tfi-r" id="tfi-retour" aria-label="Retour">' + ICO.retour + '<span></span></button><div id="tfi-rubis" role="img"></div><div class="tfi-hd"><button type="button" class="tfi-r" id="tfi-son" aria-label="Couper ou remettre le son">' + ICO.son + '</button><button type="button" class="tfi-r" id="tfi-menu" aria-label="Le plan">' + ICO.menu + '</button></div><nav id="tfi-fil" aria-label="Les étapes"></nav></header>' +
      '<main id="tfi-main"></main><section id="tfi-q" hidden><div id="tfi-qc"><p id="tfi-kick"></p><h2 id="tfi-h"></h2><div id="tfi-form" class="tfd"></div></div><div id="tfi-nav"><button type="button" class="tfi-r" id="tfi-prec" aria-label="Question précédente">' + ICO.retour + '</button><button type="button" id="tfi-suiv" class="tfi-or"><span>Continuer</span></button><button type="button" id="tfi-ex" class="tfi-li">' + ICO.oeil + '<span>Exemple</span></button><small id="tfi-sauve" aria-live="polite"></small></div></section>' +
      '<div id="tfi-bijou" aria-live="polite"></div><aside id="tfi-plan" hidden></aside>';
    document.body.appendChild(d); D.racine = d; ['gl', 'labs', 'haut', 'rubis', 'fil', 'main', 'q', 'qc', 'kick', 'h', 'form', 'nav', 'prec', 'suiv', 'ex', 'sauve', 'bijou', 'plan', 'retour', 'son', 'menu', 'voile'].forEach(function (k) { D[k] = $('tfi-' + k); });
    D.retour.onclick = retour; D.menu.onclick = ouvrirPlan; D.prec.onclick = function () { precedent(); }; D.suiv.onclick = function () { suivant(); }; D.ex.onclick = exemple;
    D.son.onclick = function () { Son.couper(!Son.actif); D.son.classList.toggle('muet', !Son.actif); }; D.son.classList.toggle('muet', !Son.actif);
    d.addEventListener('pointerdown', function () { Son.demarrer(); }, { passive: true });
    document.addEventListener('keydown', clavier);
    D.qc.addEventListener('click', apresClic); D.qc.addEventListener('input', apresSaisie);
    D.main.addEventListener('click', function (e) { var b = e.target.closest('[data-tfi]'); if (b) { var a = b.getAttribute('data-tfi'); if (ACT[a]) ACT[a](b); } else if (E.saute) { var s = E.saute; E.saute = null; s(); } });
    D.plan.addEventListener('click', function (e) { if (e.target === D.plan) return fermerPlan(); var g = e.target.closest('.tfd-g'); if (g) return agrandir(g); var b = e.target.closest('[data-tfi]'); if (b) { var a = b.getAttribute('data-tfi'); if (ACT[a]) ACT[a](b); } });
    window.addEventListener('resize', cadre); if (window.visualViewport) visualViewport.addEventListener('resize', function () { d.style.setProperty('--clav', Math.max(0, window.innerHeight - visualViewport.height - visualViewport.offsetTop) + 'px'); });
  }
  function phase(p) { E.phase = p; E.accueil = false; D.racine.setAttribute('data-phase', p); if (E.vue) D.retour.querySelector('span').textContent = /titre|envoi/.test(p) ? (!S.seul ? 'Mes 12 semaines' : PONT.ok ? 'Revenir à la leçon' : 'Fermer') : 'Semaine ' + E.s + ' · ' + NOM[E.v]; D.q.hidden = p !== 'question'; D.racine.classList.toggle('tfi-large', p === 'question' || p === 'hub' || p === 'finale'); cadre(); }
  function cadre() { if (!M.w) return; var l = /question|hub|finale/.test(E.phase); M.cote = l; }
  function scene(html, cls) { D.main.className = cls || ''; D.main.innerHTML = html || ''; D.main.scrollTop = 0; }

  /* décalage de l'image pour laisser la place au texte, sur ordinateur comme sur téléphone */
  M.avant = function (dt) {
    var a = M.w / M.h, port = M.portrait, l = M.cote, cadreTexte = !l || port, ph = E.phase;
    if (!(E.mes = ((E.mes || 0) + 1) % 6)) {
      var el = ph === 'question' ? D.q : ph === 'pause' ? D.main.querySelector(D.main.querySelector('.parle') ? '.tfi-ph' : '.tfi-pt') : /montage|charge/.test(ph) ? null : D.main.firstChild;
      E.haut = cadreTexte && el ? U.borne(el.getBoundingClientRect().top, M.h * 0.3, M.h) : 0;
      if (port && l && Math.abs((E.hautPose || 0) - E.haut) > 2) { E.hautPose = E.haut; D.racine.style.setProperty('--pt', E.haut.toFixed(0) + 'px'); }
    }
    var larg = 1.165 / (a * (port ? 1 : l ? 0.5 : 0.9)), dispo = E.haut ? (E.haut - 56) / M.h : 1, haut = E.haut ? (ph === 'pause' ? 0.74 : 0.54) / Math.max(0.2, dispo) : 0, but = U.borne(Math.max(larg, haut), 0.94, 2.9);
    M.recul = E.reculPret ? U.amorti(M.recul, but, 2.6, dt) : but; E.reculPret = true;
    var ox = port || !l ? 0 : 0.215, oy = E.haut ? U.borne((E.haut + 62) / 2 / M.h - 0.5, -0.3, 0.02) : l ? 0.01 : -0.03;
    E.ox = U.amorti(E.ox || 0, ox, 2.8, dt); E.oy = U.amorti(E.oy || 0, oy, 2.8, dt); M.vue.ox = E.ox; M.vue.oy = E.oy;
  };
  M.apres = function () { for (var i = 0; i < labs.length; i++) { var l = labs[i], p = M.projeter(l.p), on = p.z < 1 && p.x > (M.cote && !M.portrait ? M.w * 0.44 : 8) && p.x < M.w - 8 && p.y > 50; l.e.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px) translate(-50%,-50%)'; l.e.style.opacity = on && M.t > l.t0 ? 1 : 0; } };
  function etiquettes(l) { D.labs.innerHTML = ''; labs = (l || []).map(function (x) { var e = document.createElement('span'); e.className = (x.c || '') + (x.f ? ' fort' : ''); e.textContent = x.t; D.labs.appendChild(e); return { p: x.p, e: e, t0: M.t + 0.55 }; }); }
  function former(s, o) { o = o || {}; var n = M.essaim.forme(s.b || [], o); var c = {}, k; for (k in s.cam) c[k] = s.cam[k]; delete c.ox; delete c.oy; M.cadrer(c, o.coupe ? 0 : o.cam); etiquettes(s.lab); return n; }

  /* ---------- le cadran des 12 semaines ---------- */
  function resume(s, v) { var it = item(s, v), p = fige(it) ? 1 : it.statut ? progresDe(s, v) : 0; return { it: it, p: p, t: it.statut === 'corrige' ? K.fr(it.correction && it.correction.total, 1) + ' / 25' : it.statut === 'envoye' ? 'Envoyé' : p > 0 ? 'Rempli à ' + Math.round(p * 100) + ' %' : 'À faire' }; }
  function hub(prem) {
    annuler(); sauver(); E.cle = ''; E.vue = null; M.calme = false; Son.etouffer(0); Son.musique('accueil.mp3'); D.retour.hidden = true; D.menu.hidden = true; D.rubis.innerHTML = ''; D.fil.innerHTML = ''; phase('hub'); M.ambiance({ ciel: '#8a5a1c', poudre: '#ffdda6', faisceau: 0.7 });
    var tot = 0; for (var s = 1; s <= 12; s++) tot += (resume(s, 'defi').p + resume(s, 'livrable').p) / 24; M.prog = tot; if (!prem) Son.vol(1.3); choisir(S.semaine || 1, true);
  }
  function choisir(s, neuf) {
    s = s < 1 ? 12 : s > 12 ? 1 : s; S.semaine = s; var idx = [], k, l = []; for (k = 0; k < 12; k++) { var n = k === 0 ? 12 : k; idx[k] = (resume(n, 'defi').p + resume(n, 'livrable').p) / 2; if (n === s) idx[k] = Math.max(idx[k], 0.75); var a = k / 12 * TAU; l.push({ p: [Math.sin(a) * 6.35, 5 + Math.cos(a) * 6.35, 0], t: String(n), f: n === s }); }
    former({ b: F.montre({ y: 5, r: 4.6, index: idx, heure: s / 12 * TAU, minute: s / 12 * TAU + 0.0001, rubis: Math.round(M.prog * 5) }), cam: { a: 0.2 + Math.sin(s / 12 * TAU) * 0.13, e: 0.05, r: 19.5, x: 0, y: 5, z: 0, f: 36 }, lab: l }, neuf ? { duree: 1.5, etale: 0.8 } : { duree: 0.7, etale: 0.1, tourbillon: 0.05 });
    var w = window.TFD_SEMAINES[s], p = PAL.filter(function (x) { return s >= x[2] && s <= x[3]; })[0], q = S.qcm && S.qcm[s], ouv = s <= (S.ouvertes || 12);
    var h = '<div class="tfi-hub"><p class="tfi-k">Palier ' + p[0] + ' · ' + p[1] + '</p><h1><small>Semaine</small> ' + s + '</h1><p class="tfi-th">' + esc(w.theme) + '</p>';
    h += ouv ? '<div class="tfi-portes">' + ['defi', 'livrable'].map(function (v) { var r = resume(s, v); return '<button type="button" data-tfi="entrer" data-v="' + v + '" class="' + (r.it.statut || '') + '"><i style="--p:' + r.p + '"></i><b>' + NOM[v] + '</b><span>' + esc(w[v].titre) + '</span><em>' + r.t + '</em></button>'; }).join('') + '</div>' : '<p class="tfi-ferme">Cette semaine n’est pas encore ouverte.</p>';
    if (q && q.points != null) h += '<p class="tfi-mini">Ton QCM de la semaine : <b>' + K.fr(q.points, 1) + ' / 25</b></p>';
    h += '<div class="tfi-tour"><button type="button" class="tfi-r" data-tfi="moins" aria-label="Semaine précédente">' + ICO.retour + '</button><div>' + Array.from({ length: 12 }, function (_, i) { var n = i + 1, r = (resume(n, 'defi').p + resume(n, 'livrable').p) / 2; return '<button type="button" data-tfi="sem" data-s="' + n + '" aria-label="Semaine ' + n + ', ' + COURT[n] + '" aria-current="' + (n === s) + '" style="--p:' + r + '"><span>' + n + '</span></button>'; }).join('') + '</div><button type="button" class="tfi-r plus" data-tfi="plus" aria-label="Semaine suivante">' + ICO.retour + '</button></div></div>';
    scene(h, neuf ? 'entre' : 'change');
  }

  /* ---------- l'ouverture : montage rapide, puis le titre se pose ---------- */
  function entrer(s, v) {
    annuler(); fermerPlan(); S.semaine = s; S.volet = v; E.s = s; E.v = v; E.cle = cle(s, v); E.form = window.TFD_FORMS[E.cle]; E.sc = SC[E.cle]; E.w = window.TFD_SEMAINES[s][v]; E.ui = S.ui[E.cle] = S.ui[E.cle] || {}; E.i = 0; E.q = 0;
    var it = item(s, v), d = donneesDe(s, v), autreV = v === 'defi' ? 'livrable' : 'defi', autre = donneesDe(s, autreV); if (v === 'livrable' && E.form.auDemarrage && !d._pret && !fige(it)) { E.form.auDemarrage(d, autre); d._pret = true; }
    E.lecture = fige(it); if (!D.form.__v) D.form.__v = 1;
    var vue = E.vue = new K.Vue(D.form, { semaine: s, volet: v, donnees: d, ui: E.ui, lecture: E.lecture, autre: autre, lire: function (a, b) { return item(a, b).donnees ? donneesDe(a, b) : null; }, sauveTxt: function () { return S.etatSauve; }, onChange: auChangement, onStruct: function () {} });
    vue.rendre = rendreVue; E.jauges = jaugesDe(s, v, vue.d); etatSauve(''); D.retour.hidden = false; D.menu.hidden = false; majAvance(true); M.ambiance(E.sc.amb); Son.raz(); Son.demarrer(); Son.musique('s' + String(s).padStart(2, '0') + '.mp3');
    if (it.statut === 'corrige') return resultat(); var vus = memo('vus') || {}; if (vus[E.cle] || E.lecture) return titre(true); vus[E.cle] = 1; memo('vus', vus); montage();
  }
  var ANGLES = [{ a: 0.42, e: 0.05, r: 15 }, { a: -0.5, e: 0.24, r: 16 }, { a: 0.1, e: -0.02, r: 14 }, { a: -0.24, e: 0.1, r: 15 }];
  function montage() {
    phase('montage'); scene('<p class="tfi-passe">Touche pour passer</p>'); etiquettes([]); M.noir = 0; Son.montee(1.1); var mots = E.sc.mots, k = 0; E.saute = function () { annuler(); M.noir = 1; titre(); };
    var bat = function () {
      if (k >= mots.length) { M.noir = 1; E.saute = null; return titre(); }
      var a = ANGLES[k % 4], m = mots[k], g = m.length > 11; M.noir = 1; M.essaim.forme(F.mot(m, { y: 3.4, h: g ? 2.1 : 2.8, max: 15, l: 0.16 }), { duree: 0.42, etale: 0.14, tourbillon: 0.9 }); M.cadrer({ a: a.a, e: a.e, r: a.r + 2, x: 0, y: 3.3, z: 0, f: 40 }, 0); M.cadrer({ a: a.a * 0.55, r: a.r - 0.6 }, 2.2); Son.coup(0.9); vibre(12); apres(330, function () { M.impact(0.9); M.eclats.gerbe(0, 3.2, 0.5, C.or2, 90, 9); }); k++; apres(1250, bat);
    };
    apres(700, bat);
  }
  function titre(vite) {
    var it = item(E.s, E.v), p = progresDe(E.s, E.v, E.vue.d), w = E.w, n = E.form.etapes.length, dep = premiere(); phase('titre'); E.saute = null; M.noir = 1; M.calme = false; Son.etouffer(0);
    var sc = E.sc.scene(E.vue.d, dep.i, { k: '', ks: [], tab: E.ui }); former(sc, { duree: 1.5, etale: 0.7 }); Son.vol(1.2);
    var h = '<div class="tfi-tt"><p class="tfi-k">Semaine ' + E.s + ' · ' + NOM[E.v] + '</p><h1>' + esc(w.titre) + '</h1><p class="tfi-in">' + esc(w.intention) + '</p><p class="tfi-mt"><span>' + esc(w.duree) + '</span><span>' + n + ' étapes</span></p><div class="tfi-bt">';
    if (it.statut === 'envoye') h += '<button type="button" class="tfi-or" data-tfi="lire">Relire mes réponses</button><button type="button" class="tfi-li" data-tfi="retirer">Reprendre pour modifier</button></div><p class="tfi-mini">Envoyé à Clément le ' + esc(K.dateFr(it.envoye)) + '. Son retour arrive par email sous 72 h ouvrées.</p>';
    else if (it.statut === 'corrige') h += '<button type="button" class="tfi-or" data-tfi="retourClement">Voir le retour de Clément</button><button type="button" class="tfi-li" data-tfi="lire">Relire mes réponses</button></div>';
    else h += '<button type="button" class="tfi-or" data-tfi="partir">' + (p > 0.995 ? 'Relire et sceller' : p > 0 ? 'Reprendre à l’étape ' + (dep.i + 1) : 'C’est parti') + '</button><button type="button" class="tfi-li" data-tfi="plan">' + (p > 0 ? 'Choisir une étape' : 'Lire la consigne') + '</button></div>';
    scene(h + '</div>', 'entre');
  }
  /* première étape à compléter */
  function premiere() { var n = E.form.etapes.length; for (var i = 0; i < n; i++) if (faitDe(i) < 0.999) return { i: i }; return { i: n - 1, fini: true }; }

  /* ---------- une étape : le titre passe, puis les questions ---------- */
  function allerEtape(i, o) {
    o = o || {}; annuler(); fermerPlan(); var n = E.form.etapes.length; if (i >= n) return finale(); if (i < 0) return titre(true); E.i = i; E.ui.etape = i; E.q = o.fin ? 999 : 0; var e = E.form.etapes[i]; majFil(); M.calme = false; Son.etouffer(0);
    vueCachee(); if (!o.fin && !E.lecture) { E.q = premiereQuestion(); }
    if (o.fin || E.lecture || M.sobre) { phase('question'); scene(''); return montrer(E.q); }
    phase('etape'); var sc = E.sc.scene(E.vue.d, i, contexte(null)); former(sc, { duree: 1.1, etale: 0.5 }); Son.vol(1); apres(520, function () { M.impact(0.45); Son.coup(0.45); });
    scene('<div class="tfi-et"><p class="tfi-k">Étape ' + (i + 1) + ' sur ' + n + (e.g && !/^\d/.test(e.g) ? ' · ' + e.g : '') + '</p><h1>' + e.titre + '</h1><p>' + (e.aide || '') + '</p></div>', 'entre'); var go = function () { E.saute = null; annuler(); phase('question'); scene(''); montrer(E.q); }; E.saute = go; apres(o.bref ? 1500 : 2600, go);
  }
  function vueCachee() { D.form.innerHTML = '<div class="tfd-carte-c">' + E.form.etapes[E.i].rendre(E.vue.d, E.ui, E.vue.H, E.vue) + '</div>'; E.qs = decouper(D.form.firstChild); D.form.classList.toggle('tfd-lecture', !!E.lecture); if (E.lecture) E.vue.verrouiller(); }
  function premiereQuestion() { for (var k = 0; k < E.qs.length; k++) if (!complete(E.qs[k])) return k; return 0; }
  function contexte(q) { var ks = q ? q.ks : []; return { k: ks[0] || '', ks: ks, tab: E.ui }; }

  /* rendu d'une étape : le formulaire de l'appli, découpé en questions */
  function signature(el) { if (!el || !D.form.contains(el)) return null; var s = '';['data-k', 'data-v', 'data-case', 'data-tab', 'data-i', 'data-add', 'data-act', 'data-del'].forEach(function (n) { if (el.hasAttribute(n)) s += '[' + n + '="' + String(el.getAttribute(n)).replace(/"/g, '\\"') + '"]'; }); return s ? el.tagName.toLowerCase() + s : null; }
  function rendreVue() {
    var act = signature(document.activeElement), top = D.qc.scrollTop, ancien = E.qs[E.q], tab = E.tabs ? E.tabs.i : -1; vueCachee(); D.form.classList.toggle('tfd-lecture', this.lecture); if (this.lecture) this.verrouiller();
    if (ancien && ancien.sig) { var j = E.qs.findIndex(function (q) { return q.sig === ancien.sig; }); if (j >= 0) E.q = j; } if (E.tabs && tab >= 0 && E.tabs.i !== tab) E.q = 0;
    if (E.phase === 'question') { montrer(E.q, true); D.qc.scrollTop = top; if (act) { var el = D.form.querySelector(act); if (el) try { el.focus({ preventScroll: true }); } catch (e) {} } }
  }
  var RECURSE = ['tfd-groupe', 'tfd-marche', 'tfd-pile', 'tfd-boucle', 'tfd-triade', 'tfd-chaine', 'tfd-indices', 'tfd-seuils', 'tfd-frise', 'tfd-deux-col', 'col', 'tfd-temps-l', 'tfd-sous', 'tfd-perte'], ANNEXE = ['aide', 'tfd-mini', 'tfd-alerte', 'tfd-hypo', 'tfd-sugg', 'tfd-ajout', 'tfd-lignes', 'actions', 'note', 'tfd-cadenas', 'tfd-chiffres', 'tfd-reprise', 'tfd-sep', 'tfd-lg', 'fond', 'tfd-k2', 'tfd-tab-pts', 'tfd-formule', 'lg', 'tfd-jauge-ech', 'tfd-engage', 'tfd-signe', 'tfd-regle-or', 'erreur', 'tfd-rappel'];
  function a(x, l) { return l.some(function (c) { return x.classList && x.classList.contains(c); }); }
  function txt(x) { return x ? x.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function decouper(rac) {
    var qs = [], cour = null, att = [], nus = null; E.tabs = null;
    function neuve(n, ctx, par, t) { cour = { n: att.concat([n]), ctx: ctx, par: par, t: t, ty: '', tab: !!E.tabs }; att = []; qs.push(cour); return cour; }
    function suivre(n) { if (cour) cour.n.push(n); else att.push(n); }
    (function va(p, ctx, prof) {
      Array.prototype.slice.call(p.children).forEach(function (x) {
        if (/^(BR|STYLE)$/.test(x.tagName)) return;
        if (x.tagName === 'H4') { ctx = txt(x).replace(/^\d{1,2}( et \d)?(\s*·\s*|(?=[A-ZÀ-Ü]))/, ''); x.classList.add('tfi-cache'); return; }
        if (a(x, ['tfd-temps', 'tfd-bande'])) { var bs = x.querySelectorAll('[data-tab]'), s = 0; bs.forEach(function (b, i) { if (b.getAttribute('aria-selected') === 'true') s = i; }); E.tabs = { e: x, nom: bs[0] && bs[0].getAttribute('data-tab'), n: bs.length, i: s }; x.classList.add('tfi-onglets'); return; }
        if (a(x, ['tfd-marche-t'])) { cour = null; ctx = txt(x.querySelector('b')) || ctx; att.push(x); return; }
        if (a(x, ANNEXE) || x.hasAttribute('data-out') || (x.tagName === 'P' && !a(x, ['tfd-phrase', 'tfd-regle-ligne']))) { if (a(x, ['actions']) && !x.querySelector('[data-act],[data-add]')) { x.classList.add('tfi-cache'); return; } suivre(x); return; }
        if (x.querySelector && x.querySelector('.k2') && a(p, ['tfd-frise'])) { neuve(x, ctx, p, txt(x.querySelector('.k2'))); x.querySelector('.k2').classList.add('tfi-cache'); return; }
        if (a(x, RECURSE) || (prof < 5 && x.tagName === 'DIV' && !x.className)) { var av = cour, garde = ctx; if (!a(x, ['tfd-pile', 'tfd-sous'])) cour = null; va(x, garde, prof + 1); if (!cour) cour = av; return; }
        if (a(x, ['nd', 'ind', 'm', 's']) && x.parentNode !== rac) { var k2 = x.querySelector('.k2'); neuve(x, ctx, p, txt(k2).replace(/^\d\s*·\s*/, '')); if (k2) k2.classList.add('tfi-cache'); cour.ty = 'k2'; return; }
        if (a(x, ['tfd-grille2', 'tfd-grille3']) && x.querySelector('textarea,.tfd-cycle,.tfd-champ-cap')) { va(x, ctx, prof + 1); return; }
        if (a(x, ['tfd-case'])) { if (cour && cour.ty === 'case' && cour.par === p) { cour.n.push(x); return; } neuve(x, ctx, p).ty = 'case'; return; }
        if (a(x, ['saisie', 'puces', 'tfd-regle-ligne', 'tfd-question', 'tfd-rang', 'tfd-pas', 'tfd-duel', 'tfd-grille-ex'])) { if (cour && cour.par === p && cour.ty === 'nu') { cour.n.push(x); return; } neuve(x, ctx, p).ty = 'nu'; return; }
        neuve(x, ctx, p);
      });
    })(rac, '', 0);
    if (att.length) { if (qs.length) qs[qs.length - 1].n = qs[qs.length - 1].n.concat(att); else qs.push({ n: att, ctx: '', ty: 'lecture' }); }
    var et = E.form.etapes[E.i];
    qs.forEach(function (q, i) {
      var ks = []; q.n.forEach(function (n) { [n].concat(Array.prototype.slice.call(n.querySelectorAll('[data-k],[data-case]'))).forEach(function (e) { var k = e.getAttribute && (e.getAttribute('data-k') || e.getAttribute('data-case')); if (k && ks.indexOf(k) < 0) ks.push(k); }); }); q.ks = ks; q.sig = (ks[0] || '') + '|' + (ks.length ? '' : i);
      var ch = []; q.n.forEach(function (n) { if (n.classList.contains('champ')) ch.push(n); else if (a(n, ['tfd-grille2', 'tfd-grille3'])) ch = ch.concat(Array.prototype.slice.call(n.querySelectorAll('.champ'))); });
      if (ch.length === 1 && ch[0].querySelector('.lbl>span')) { var lb = ch[0].querySelector('.lbl'), nb = lb.querySelector('.tfd-num'); q.t = txt(lb.querySelector('span')).replace(/^\d(?=[A-ZÀ-Ü])/, ''); q.small = txt(lb.querySelector('small')); lb.classList.add('tfi-cache'); }
      q.kick = q.t && q.ctx && q.ctx !== q.t && !(E.tabs && /\d+ sur \d+/.test(q.ctx)) ? q.ctx : ''; q.t = q.t || q.ctx || et.titre;
    });
    return qs;
  }
  function facultatif(e) { var p = (e.getAttribute('placeholder') || '') + ' ' + txt(e.closest('.champ') && e.closest('.champ').querySelector('.lbl')); return /facultati/i.test(p); }
  function complete(q) {
    var d = E.vue.d, ok = true, cas = 0, casOk = 0, vu = {}; q.n.forEach(function (n) { [n].concat(Array.prototype.slice.call(n.querySelectorAll('input[data-k],textarea[data-k],[data-v][data-k],[data-case]'))).forEach(function (e) { if (!e.getAttribute) return; var c = e.getAttribute('data-case'), k = e.getAttribute('data-k'); if (c) { cas++; if (K.get(d, c)) casOk++; return; } if (!k || vu[k]) return; vu[k] = 1; if (e.tagName !== 'BUTTON' && !e.hasAttribute('data-v') && facultatif(e)) return; if (K.vide(K.get(d, k))) ok = false; }); });
    if (!Object.keys(vu).length && cas) return casOk > 0; return ok;
  }

  /* ---------- une question à l'écran ---------- */
  function montrer(n, sur) {
    n = Math.max(0, Math.min(n, E.qs.length - 1)); E.q = n; var q = E.qs[n], ps = E.sc.pause, vus = memo('pauses') || {}; if (!q) return;
    if (!sur && ps && !E.lecture && !vus[E.cle] && q.ks.some(function (k) { return ps.avant.test(k); })) { vus[E.cle] = 1; memo('pauses', vus); return pause(function () { phase('question'); scene(''); montrer(n); }); }
    var tout = D.form.firstChild; tout.querySelectorAll('.tfi-actif,.tfi-porte').forEach(function (x) { x.classList.remove('tfi-actif', 'tfi-porte'); }); q.n.forEach(function (x) { x.classList.add('tfi-actif'); var p = x.parentNode; while (p && p !== tout) { p.classList.add('tfi-porte'); p = p.parentNode; } });
    D.h.textContent = q.t.replace(/«\s/g, '«\u00a0').replace(/\s([»?!:;])/g, '\u00a0$1'); D.kick.innerHTML = '<b>' + esc(E.form.etapes[E.i].t) + '</b>' + (E.tabs ? '<span>' + (E.tabs.i + 1) + ' / ' + E.tabs.n + '</span>' : '') + (q.kick ? '<span>' + esc(q.kick) + '</span>' : '') + (q.small ? '<em>' + esc(q.small) + '</em>' : ''); D.h.classList.toggle('long', q.t.length > 34);
    if (E.tabs) E.tabs.e.classList.toggle('tfi-cache', !q.tab); habiller(q); if (!sur) { D.qc.scrollTop = 0; D.qc.classList.remove('entre'); void D.qc.offsetWidth; D.qc.classList.add('entre'); }
    var der = n === E.qs.length - 1, sousTab = der && E.tabs && E.tabs.i < E.tabs.n - 1; D.suiv.querySelector('span').textContent = der && !sousTab ? (E.i === E.form.etapes.length - 1 ? 'Relire et sceller' : 'Verrouiller l’étape') : 'Continuer'; D.suiv.classList.toggle('pret', complete(q));
    var ex = window.TFD_EXEMPLES && window.TFD_EXEMPLES[E.cle] && window.TFD_EXEMPLES[E.cle][E.i]; D.ex.hidden = !ex || E.lecture; E.vue.leger(); majFil(); construire(sur);
    if (!sur && !M.tactile && !E.lecture) { var c = q.n.map(function (x) { return x.matches && x.matches('input,textarea') ? x : x.querySelector('input[data-k]:not([type=file]):not([type=url]),textarea'); }).filter(Boolean)[0]; if (c && !c.value) apres(450, function () { try { c.focus({ preventScroll: true }); } catch (e) {} }); }
  }
  function construire(doux) { var q = E.qs[E.q], s; try { s = E.sc.scene(E.vue.d, E.i, contexte(q)); } catch (e) { console.warn('scène', E.cle, E.i, e); return; } var n = former(s, doux ? { duree: 0.75, etale: 0.2, tourbillon: 0.14 } : { duree: 1.05, etale: 0.42 }); if (!doux && n > 60) Son.vol(0.9); return n; }

  /* touches ludiques posées sur les champs de l'appli */
  var GL = {
    'Accumulation': 'M2 5 6 16 9 13 12 16 15 13 18 15 22 6', 'Hausse': 'M2 19 8 12 12 15 22 4', 'Distribution': 'M2 17 6 6 9 9 12 6 15 9 18 7 22 18', 'Baisse': 'M2 5 8 12 12 9 22 20', 'Haussière': 'M3 18 20 6M20 6h-7M20 6v7', 'Baissière': 'M3 6 20 18M20 18h-7M20 18v-7', 'Sans tendance claire': 'M2 12 6 9 10 14 14 10 18 14 22 11', 'Range': 'M2 6h20M2 18h20M3 15 8 9 13 15 18 9 21 13', 'Montants': 'M2 20 6 13 9 16 13 8 16 11 22 3', 'Descendants': 'M2 4 6 11 9 8 13 16 16 13 22 21', 'Plat': 'M3 12h18',
    'Au-dessus': 'M2 18C8 18 14 14 22 14M3 9 9 5 14 8 21 3', 'En dessous': 'M2 6C8 6 14 10 22 10M3 15 9 19 14 16 21 21', 'Collé à la moyenne': 'M2 13C8 9 14 15 22 11M3 12 9 13 14 10 21 13', 'Marteau': 'M8 4h8v5H8zM12 9v12', 'Étoile filante': 'M8 15h8v5H8zM12 15V3', 'Doji': 'M7 12h10M12 3v18', 'Grande bougie pleine': 'M7 4h10v16H7z', 'Englobante haussière': 'M4 9h4v6H4zM12 4h8v16h-8z', 'Englobante baissière': 'M4 9h4v6H4zM12 4h8v16h-8zM12 12h8'
  };
  var MOL = [[/(^|\.)risque$/, 0.1, 3, 0.1], [/^wr$/, 10, 90, 1], [/ratioMin$/, 1, 6, 0.1], [/^perteJour$/, 0.5, 6, 0.5], [/^perteSemaine$/, 1, 12, 0.5]];
  var AMO = [[/(^|\.)(bilan|diff|recul)$/, ['Ce qui m’a surpris, c’est ', 'Avant, je… Maintenant, je ', 'La prochaine fois, je ']], [/(^|\.)(obs|lecture|conclusion|analyse|comprends)$/, ['Ce que je constate, c’est ', 'Je reste prudent, parce que ', 'Ce que je vais changer : ']], [/(^|\.)lecon$/, ['J’ai respecté mon plan sur ', 'Ce que je garde : ']], [/bilan\.(change|pas)$/, ['En semaine 1, je ', 'Aujourd’hui, je ']], [/recit\.(contexte)$/, ['En journalier, le marché est ']], [/recit\.structure$/, ['Les derniers sommets sont ', 'Les derniers creux sont ']], [/recit\.niveaux$/, ['Le niveau qui compte le plus est ']], [/recit\.signaux$/, ['La bougie du ']], [/(^|\.)adapt$/, ['L’étape qui a sauté, c’est ', 'Je la remplace par ']], [/(^|\.)motif$/, ['Je choisis ça parce que mes chiffres ']]];
  function habiller(q) {
    if (E.lecture) return;
    q.n.forEach(function (n) {
      n.querySelectorAll('.puce[data-v]').forEach(function (b) { var g = GL[b.getAttribute('data-v')]; if (g && !b.querySelector('svg')) { b.classList.add('glyphe'); b.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + g + '"/></svg>'); } });
      n.querySelectorAll('input[data-k]').forEach(function (el) {
        var k = el.getAttribute('data-k'), z = el.closest('.saisie'), m = MOL.filter(function (r) { return r[0].test(k); })[0]; if (!z || z.__m) return; z.__m = 1; if (m && el.getAttribute('inputmode') === 'decimal') molette(el, z, m);
        if (/(^|\.)date$/.test(k) && !el.closest('.tfd-tab-tr')) { var iso = el.type === 'date', f = function (j) { var x = new Date(Date.now() - j * 864e5), J = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'], Q = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']; return iso ? x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0') : J[x.getDay()] + ' ' + x.getDate() + ' ' + Q[x.getMonth()]; }; var r = document.createElement('div'); r.className = 'tfi-vite'; [['Aujourd’hui', 0], ['Hier', 1]].forEach(function (x) { var b = document.createElement('button'); b.type = 'button'; b.textContent = x[0]; b.onclick = function (e) { e.stopPropagation(); el.value = f(x[1]); el.dispatchEvent(new Event('input', { bubbles: true })); Son.choix(); }; r.appendChild(b); }); z.insertAdjacentElement('afterend', r); }
      });
      var ta = n.matches('textarea') ? [n] : n.querySelectorAll('textarea[data-k]'); Array.prototype.forEach.call(ta, function (el) { var am = AMO.filter(function (r) { return r[0].test(el.getAttribute('data-k')); })[0], z = el.closest('.saisie'); if (!am || !z || z.__a || el.value) return; z.__a = 1; var r = document.createElement('div'); r.className = 'tfi-vite amorces'; am[1].forEach(function (t) { var b = document.createElement('button'); b.type = 'button'; b.textContent = t.trim() + '…'; b.onclick = function (e) { e.stopPropagation(); el.value = (el.value ? el.value.replace(/\s*$/, '\n') : '') + t; el.dispatchEvent(new Event('input', { bubbles: true })); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }; r.appendChild(b); }); z.insertAdjacentElement('beforebegin', r); });
    });
  }
  /* molette de précision : on fait glisser la règle graduée */
  function molette(el, z, m) {
    var r = document.createElement('div'); r.className = 'tfi-molette'; r.setAttribute('aria-hidden', 'true'); r.innerHTML = '<i></i><b></b>'; z.insertAdjacentElement('afterend', r); var b = r.firstChild, px = 11, v0, x0, der;
    function val() { var v = K.num(el.value); return v == null ? null : U.borne(v, m[1], m[2]); } function pose() { var v = val(); b.style.backgroundPositionX = 'calc(50% - ' + (((v == null ? m[1] : v) - m[1]) / m[3] * px).toFixed(1) + 'px)'; } pose(); el.addEventListener('input', pose);
    r.addEventListener('pointerdown', function (e) { x0 = e.clientX; v0 = val(); if (v0 == null) v0 = m[1]; der = v0; r.setPointerCapture(e.pointerId); r.classList.add('prise'); });
    r.addEventListener('pointermove', function (e) { if (!r.classList.contains('prise')) return; var v = U.borne(Math.round((v0 - (e.clientX - x0) / px * m[3]) / m[3]) * m[3], m[1], m[2]); if (Math.abs(v - der) < m[3] / 2) return; der = v; el.value = K.fr(v, 2); Son.tic(); vibre(4); el.dispatchEvent(new Event('input', { bubbles: true })); });
    var fin = function () { r.classList.remove('prise'); }; r.addEventListener('pointerup', fin); r.addEventListener('pointercancel', fin);
  }

  /* ---------- réactions à chaque réponse ---------- */
  function apresClic(e) {
    if (E.phase !== 'question' || E.lecture) return; var b = e.target.closest('[data-v],[data-case],[data-act],[data-add],[data-d]'); if (!b) return; var q = E.qs[E.q], k = b.getAttribute('data-k'), v = b.getAttribute('data-v');
    Son.choix(); vibre(8); M.impact(0.32); M.eclats.gerbe(M.vue.x, 3.4, 1.5, C.or2, 26, 6); construire(true); if (!q) return;
    clearTimeout(E.auto); var champs = q.n.reduce(function (s, n) { return s + n.querySelectorAll('input[data-k],textarea[data-k]').length + (n.matches('input,textarea') ? 1 : 0); }, 0);
    if (k && v != null && !b.hasAttribute('data-multi') && !champs && q.ks.length === 1 && !b.hasAttribute('data-act') && K.get(E.vue.d, k) === v && complete(q) && !document.querySelector('#tfi-form .tfi-actif .tfd-alerte:not(.ok)')) { var c = E.q, i = E.i; E.auto = setTimeout(function () { if (E.phase === 'question' && E.q === c && E.i === i) suivant(); }, 950); }
  }
  var dSc = 0; function apresSaisie() { if (E.phase !== 'question') return; clearTimeout(E.auto); Son.touche(); M.eclats.gerbe(M.vue.x + (Math.random() - 0.5) * 5, 2 + Math.random() * 3.5, 1.4, C.or2, 3, 3); D.suiv.classList.toggle('pret', complete(E.qs[E.q])); clearTimeout(dSc); dSc = setTimeout(function () { if (E.phase === 'question') construire(true); }, 260); }
  function suivant() {
    clearTimeout(E.auto); if (E.phase !== 'question') return; if (E.q < E.qs.length - 1) return montrer(E.q + 1);
    if (E.tabs && E.tabs.i < E.tabs.n - 1) { E.ui[E.tabs.nom] = E.tabs.i + 1; E.q = 0; vueCachee(); if (E.lecture) E.vue.verrouiller(); M.impact(0.4); Son.coup(0.4); return montrer(Math.max(0, E.qs.findIndex(function (q) { return q.tab; }))); } finEtape();
  }
  function precedent() { clearTimeout(E.auto); if (E.q > 0 && !(E.tabs && E.tabs.i > 0 && E.qs[E.q].tab && !E.qs[E.q - 1].tab)) return montrer(E.q - 1); if (E.tabs && E.tabs.i > 0) { E.ui[E.tabs.nom] = E.tabs.i - 1; vueCachee(); if (E.lecture) E.vue.verrouiller(); return montrer(999); } if (E.i > 0) return allerEtape(E.i - 1, { fin: true }); titre(true); }
  function finEtape() {
    var i = E.i, n = E.form.etapes.length, ok = faitDe(i) > 0.999, halte = E.sc.halte && E.sc.halte[i], suite = function () { E.saute = null; if (i + 1 >= n) return finale(); allerEtape(i + 1); }; if (E.lecture) return i + 1 >= n ? titre(true) : allerEtape(i + 1);
    if (!ok) return suite(); annuler(); phase('verrou'); var faits = 0; for (var k = 0; k < n; k++) if (faitDe(k) > 0.999) faits++;
    former({ b: F.engrenage(0, 3.9, 0, 3.1, n * 2, { v: 1.4, p: 1, c: C.or, cd: C.or2, ld: 0.7, lm: 1.6 }).concat(F.anneau(n * 4, 1.9, { y: 3.9, z: 0.5, e: 0.24, p: 0.3 }, function (j) { var on = Math.floor(j / 4) < faits; return { c: on ? C.or2 : C.n2, l: on ? 1.8 : 0 }; })), cam: { a: 0.45, e: 0.1, r: 15, x: 0, y: 3.8, z: 0, f: 36 } }, { duree: 0.62, etale: 0.18, tourbillon: 0.6, cam: 0.9 });
    apres(620, function () { M.impact(1); Son.verrou(); vibre([18, 40, 30]); M.eclats.gerbe(0, 3.9, 1, C.or2, 130, 11); }); scene('<div class="tfi-ver"><h1>' + (faits === n ? 'Tout est en place' : 'Étape ' + (i + 1) + ' verrouillée') + '</h1><p>' + (faits === n ? 'Il ne te reste plus qu’à sceller.' : faits + ' sur ' + n) + '</p></div>', 'entre');
    if (halte && faitDe(i + 1) < 0.999) return apres(2300, function () { E.saute = null; phase('halte'); M.calme = true; Son.etouffer(1); scene('<div class="tfi-halte"><h1>À demain.</h1><p>' + halte + '</p><p class="tfi-mini">Tout est enregistré.</p><div class="tfi-bt"><button type="button" class="tfi-or" data-tfi="' + (S.seul ? 'fermer' : 'hub') + '">Je reviens demain</button><button type="button" class="tfi-li" data-tfi="suite" data-i="' + (i + 1) + '">Continuer maintenant</button></div></div>', 'entre'); });
    E.saute = suite; apres(2300, suite);
  }

  /* ---------- la pause : « Stop, une seconde. » ---------- */
  function pause(fin) {
    annuler(); phase('pause'); M.calme = true; Son.etouffer(2); Son.pause(); var ps = E.sc.pause, k = -1, voix = null; clearTimeout(E.auto); if (document.activeElement) document.activeElement.blur(); etiquettes([]);
    former({ b: F.anneau(60, 3.4, { y: 3.9, e: 0.1, c: C.or2, l: 0.9, tour: 0.12 }), cam: { a: 0.05, e: 0.05, r: 17, x: 0, y: 3.8, z: 0, f: 36 } }, { duree: 1.7, etale: 0.6 });
    scene('<div class="tfi-pa"><div class="tfi-pt"><p>Stop, une seconde.</p><h1>' + ps.titre + '</h1></div><p class="tfi-ph" aria-live="polite"></p><div class="tfi-pb"><i></i></div><button type="button" class="tfi-li" data-tfi="finpause">Passer</button></div>', 'entre');
    var boite = D.main.firstChild, ph = boite.querySelector('.tfi-ph'), barre = boite.querySelector('i');
    var clore = E.finPause = function () { annuler(); if (voix) voix.pause(); M.calme = false; Son.etouffer(0); E.finPause = null; E.saute = null; M.impact(0.5); Son.coup(0.5); fin(); };
    function phrase() {
      k++; if (k >= ps.phrases.length) { E.saute = null; var b = boite.querySelector('button'); b.className = 'tfi-or'; b.textContent = 'Je reprends'; boite.classList.add('fini'); barre.style.transform = 'scaleX(1)'; return; }
      boite.classList.add('parle'); var p = ps.phrases[k], s = p[1](), mots = p[0].replace(/\s([?!:;»%])/g, '\u00a0$1').replace(/«\s/g, '«\u00a0').split(' '); ph.innerHTML = mots.map(function (m, j) { return '<span style="animation-delay:' + (j * 75) + 'ms">' + m + '</span>'; }).join(' '); former(s, { duree: 1.35, etale: 0.6 }); Son.phrase(); if (s.coup) apres(720, function () { M.impact(s.coup); Son.coup(s.coup * 0.8); }); barre.style.transform = 'scaleX(' + (k + 1) / ps.phrases.length + ')'; E.saute = function () { annuler(); phrase(); }; apres(Math.max(3400, mots.length * 345 + 1500), phrase);
    }
    if (ps.audio && ps.temps) { voix = Son.voix(ps.audio, null); ps.temps.forEach(function (t) { apres(t * 1000, phrase); }); } else { E.saute = function () { annuler(); phrase(); }; apres(3000, phrase); }
  }

  /* ---------- progression, rubis ---------- */
  function majFil() { D.fil.innerHTML = E.form.etapes.map(function (e, k) { var x = faitDe(k); return '<button type="button" data-et="' + k + '" aria-label="Étape ' + (k + 1) + ' : ' + esc(e.t) + '" aria-current="' + (k === E.i && E.phase !== 'titre') + '" style="--p:' + x + '"></button>'; }).join(''); D.fil.querySelectorAll('button').forEach(function (b) { b.onclick = function () { allerEtape(+b.getAttribute('data-et'), { bref: true }); }; }); }
  function majAvance(neuf) {
    if (!E.vue) return; var j = jaugesDe(E.s, E.v, E.vue.d), cr = E.w.criteres, gagne = []; if (!neuf) j.forEach(function (x, i) { if (x >= 0.999 && (E.jauges[i] || 0) < 0.999) gagne.push(i); }); E.jauges = j; var p = 0, t = 0; cr.forEach(function (c, i) { t += c.p; p += j[i] * c.p; }); M.prog = p / t;
    D.rubis.innerHTML = cr.map(function (c, i) { return '<i class="' + (j[i] >= 0.999 ? 'on' : '') + '" style="--p:' + j[i] + '"></i>'; }).join('') + '<b>' + Math.round(p / t * 100) + '<small>%</small></b>'; D.rubis.setAttribute('aria-label', 'Rempli à ' + Math.round(p / t * 100) + ' %, ' + j.filter(function (x) { return x >= 0.999; }).length + ' rubis sur ' + cr.length); majFil();
    if (gagne.length && !E.lecture) { E.file = E.file.concat(gagne); if (!E.bij) bijou(); }
  }
  function bijou() { var i = E.file.shift(); if (i == null) { E.bij = 0; return; } E.bij = 1; var c = E.w.criteres[i], n = E.jauges.filter(function (x) { return x >= 0.999; }).length; setTimeout(function () { D.bijou.innerHTML = '<div><i></i><p>Rubis ' + n + ' sur ' + E.w.criteres.length + '<b>' + esc(c.c) + '</b></p></div>'; Son.rubis(n - 1); vibre([10, 30, 10]); M.impact(0.5); M.eclats.gerbe(M.vue.x, 3.8, 1.5, '#ff2d55', 80, 9); setTimeout(function () { D.bijou.innerHTML = ''; bijou(); }, 2300); }, 420); }

  /* ---------- la fin : on relit, on maintient, on scelle ---------- */
  function finale() {
    if (E.lecture) return item(E.s, E.v).statut === 'corrige' ? resultat() : titre(true);
    annuler(); phase('finale'); E.saute = null; M.calme = false; Son.etouffer(0); var j = E.jauges, n = E.form.etapes.length, faits = E.form.etapes.map(function (e, k) { return faitDe(k); }), reste = faits.filter(function (x) { return x < 0.999; }).length, rub = j.filter(function (x) { return x >= 0.999; }).length, idx = []; for (var k = 0; k < 12; k++) idx[k] = k / 12 < M.prog + 0.001 ? 1 : 0;
    former({ b: F.montre({ y: 5, r: 4.4, rubis: rub, index: idx, heure: -0.9, minute: 1.05 }), cam: { a: 0.32, e: 0.05, r: 18.5, x: 0, y: 5, z: 0, f: 36 } }, { duree: 1.6, etale: 0.9 }); Son.vol(1.4); apres(1500, function () { M.impact(0.5); Son.coup(0.5); });
    scene('<div class="tfi-fi"><p class="tfi-k">Dernière étape</p><h1>' + (reste ? 'Presque prêt' : 'Relis, puis scelle') + '</h1><p class="tfi-in">' + (reste ? 'Il reste ' + reste + ' étape' + (reste > 1 ? 's' : '') + ' à compléter. Tu peux y revenir, ou envoyer tel quel : Clément notera ce qu’il reçoit.' : 'Tout est rempli. Un dernier coup d’œil, et tu envoies à Clément.') + '</p><ul class="tfi-rec">' + E.form.etapes.map(function (e, k) { return '<li><button type="button" data-tfi="etape" data-i="' + k + '" class="' + (faits[k] > 0.999 ? 'ok' : '') + '"><i style="--p:' + faits[k] + '"></i>' + e.t + '</button></li>'; }).join('') + '</ul><ul class="tfi-cri">' + E.w.criteres.map(function (c, k) { return '<li class="' + (j[k] >= 0.999 ? 'on' : '') + '"><i></i><span>' + esc(c.c) + '</span><small>' + c.p + ' pts</small></li>'; }).join('') + '</ul><div class="tfi-sc"><button type="button" id="tfi-sceller" class="tfi-or"><u></u><span>' + (reste ? 'Maintiens pour envoyer quand même' : 'Maintiens pour sceller') + '</span></button><small>Une fois envoyé, ton travail est figé. Tu pourras le reprendre tant qu’il n’est pas corrigé.</small></div></div>', 'entre'); tenir($('tfi-sceller'));
  }
  function tenir(b) {
    var t0 = 0, raf = 0, u = b.querySelector('u'), lance = false; function fin() { cancelAnimationFrame(raf); t0 = 0; if (!lance) { u.style.transform = 'scaleX(0)'; b.classList.remove('tenu'); } }
    function pas() { if (!t0) return; var x = (performance.now() - t0) / 1300; u.style.transform = 'scaleX(' + Math.min(1, x) + ')'; M.fx.secousse = Math.max(M.fx.secousse, x * 0.4); if (x >= 1) { lance = true; envoyer(b); return; } raf = requestAnimationFrame(pas); }
    function debut(e) { if (lance || t0) return; if (e.button) return; t0 = performance.now(); b.classList.add('tenu'); Son.montee(1.3); vibre(20); pas(); }
    b.addEventListener('pointerdown', debut); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (x) { b.addEventListener(x, fin); }); b.addEventListener('contextmenu', function (e) { e.preventDefault(); }); b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) debut({}); } }); b.addEventListener('keyup', fin); b.__rate = function () { lance = false; fin(); };
  }
  function envoyer(b) {
    b.disabled = true; b.querySelector('span').textContent = 'Envoi…'; var d = K.copie(E.vue.d), s = E.s, v = E.v;
    sauver().then(function () { return P().api('defiEnvoyer', { jeton: P().jeton(), semaine: s, volet: v, donnees: d }); }).then(function (r) {
      if (!r.ok) { b.disabled = false; b.querySelector('span').textContent = 'Réessayer'; b.__rate(); P().toast(r.erreur || 'Envoi impossible.', true); return; }
      var k = cle(s, v); S.items[k] = Object.assign(S.items[k] || {}, { semaine: s, volet: v, statut: 'envoye', envoye: r.envoye || K.maintenant(), donnees: d, sale: false }); S.etatSauve = ''; celebration();
    });
  }
  function celebration() {
    annuler(); phase('envoi'); etiquettes([]); scene(''); M.prog = 1; Son.envoi(); vibre([30, 60, 30, 60, 80]); M.impact(1.2); M.eclats.gerbe(0, 5, 1, C.or2, 260, 15);
    former({ b: F.sceau(0, 4, 0, 3.4), cam: { a: 0.02, e: 0.03, r: 13, x: 0, y: 4, z: 0, f: 40 } }, { duree: 0.75, etale: 0.25, tourbillon: 1, cam: 0.8 }); apres(900, function () { M.impact(1.1); Son.coup(1); M.eclats.gerbe(0, 4, 1, C.or2, 220, 14); });
    apres(2100, function () { former({ b: F.mot('ENVOYÉ', { y: 4, h: 2.7, max: 14.5, l: 0.3 }), cam: { a: -0.3, e: 0.08, r: 17, x: 0, y: 3.6, z: 0, f: 36 } }, { duree: 0.9, etale: 0.4, tourbillon: 0.9 }); Son.vol(0.8); apres(900, function () { M.impact(0.8); Son.coup(0.8); }); });
    apres(3500, function () { var autre = E.v === 'defi' ? 'livrable' : 'defi', fait = fige(item(E.s, autre)); scene('<div class="tfi-ap"><h1>C’est entre les mains de Clément.</h1><p>Son retour arrive par email sous 72 h ouvrées.</p><div class="tfi-bt">' + (S.seul ? '<button type="button" class="tfi-or" data-tfi="fermer">' + (PONT.ok ? 'Revenir à la leçon' : 'Terminer') + '</button>' : (fait ? '' : '<button type="button" class="tfi-or" data-tfi="entrer" data-v="' + autre + '">Passer au ' + (autre === 'defi' ? 'défi' : 'livrable') + '</button>') + '<button type="button" class="tfi-li" data-tfi="hub">Mes 12 semaines</button>') + '</div></div>', 'entre'); });
  }
  /* ---------- le retour de Clément ---------- */
  function resultat() {
    var it = item(E.s, E.v), co = it.correction || {}, w = E.w, note = K.fr(co.total, 1); phase('montage'); M.noir = 0; scene(''); etiquettes([]); Son.montee(1); M.prog = (co.total || 0) / 25;
    apres(800, function () { M.noir = 1; M.essaim.forme(F.mot(note, { y: 4, h: 4, max: 10, l: 0.3 }), { duree: 0.6, etale: 0.2, tourbillon: 0.9 }); M.cadrer({ a: -0.4, e: 0.08, r: 16, x: 0, y: 3.8, z: 0, f: 38 }, 0); M.cadrer({ a: 0.15, r: 15 }, 3); Son.coup(1); apres(420, function () { M.impact(1); M.eclats.gerbe(0, 4, 1, C.or2, 200, 13); Son.rubis(4); }); });
    var suite = function () { E.saute = null; annuler(); phase('finale'); M.noir = 1; former({ b: F.mot(note, { y: 5, h: 3.4, max: 11, l: 0.25 }).concat(F.mot('SUR 25', { y: 2, h: 1.1, max: 7, c: C.laiton, l: 0.05 })), cam: { a: 0.25, e: 0.06, r: 17, x: 0, y: 3.8, z: 0, f: 36 } }); scene('<div class="tfi-fi"><p class="tfi-k">Le retour de Clément · ' + esc(K.dateFr(co.le, true)) + '</p><h1>' + note + ' <small>/ 25</small></h1>' + (co.commentaire ? '<blockquote>' + esc(co.commentaire) + '</blockquote>' : '') + '<ul class="tfi-cri note">' + w.criteres.map(function (c, k) { var x = (co.notes || [])[k]; return '<li class="' + (x >= c.p ? 'on' : '') + '" style="--p:' + (x || 0) / c.p + '"><i></i><span>' + esc(c.c) + '</span><small>' + K.fr(x, 1) + ' / ' + c.p + '</small></li>'; }).join('') + '</ul><div class="tfi-bt"><button type="button" class="tfi-or" data-tfi="lire">Relire mes réponses</button>' + (S.seul ? '' : '<button type="button" class="tfi-li" data-tfi="hub">Mes 12 semaines</button>') + '</div></div>', 'entre'); }; E.saute = suite; apres(3600, suite);
  }

  /* ---------- le plan (menu), l'exemple ---------- */
  function ouvrirPlan() {
    if (!E.vue) return; var w = E.w; D.plan.innerHTML = '<div class="tfi-pl"><button type="button" class="tfi-r x" data-tfi="ferme" aria-label="Fermer">' + ICO.x + '</button><p class="tfi-k">Semaine ' + E.s + ' · ' + NOM[E.v] + '</p><h2>' + esc(w.titre) + '</h2><ol class="tfi-etp">' + E.form.etapes.map(function (e, k) { var x = faitDe(k); return '<li><button type="button" data-tfi="etape" data-i="' + k + '" aria-current="' + (k === E.i) + '"><i style="--p:' + x + '" class="' + (x > 0.999 ? 'ok' : '') + '"></i><span><b>' + e.t + '</b>' + e.titre + '</span></button></li>'; }).join('') + '<li><button type="button" data-tfi="finale"><i class="sc"></i><span><b>Envoi</b>Relire et sceller</span></button></li></ol><details' + (E.phase === 'titre' && M.prog < 0.01 ? ' open' : '') + '><summary>La consigne</summary><ol>' + w.etapes.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ol></details><details><summary>Ce que Clément regarde</summary><ul>' + w.criteres.map(function (c) { return '<li><b>' + esc(c.c) + '</b> · ' + c.p + ' points. ' + esc(c.a) + '</li>'; }).join('') + '</ul></details><div class="tfi-pbt"><button type="button" class="tfi-li" data-tfi="repause">Revoir la pause « ' + E.sc.pause.titre + ' »</button><button type="button" class="tfi-li" data-tfi="reouv">Revoir l’ouverture</button><button type="button" class="tfi-li" data-tfi="simple">Passer en version simple</button></div>' + (T.menuPlus || '') + '</div>'; D.plan.hidden = false; Son.tic(); D.plan.querySelector('.x').focus({ preventScroll: true });
  }
  function fermerPlan() { if (D.plan && !D.plan.hidden) { D.plan.hidden = true; D.plan.innerHTML = ''; } }
  function exemple() { var v = E.vue, i = E.i; v.ui.ex = v.ui.ex || {}; v.ui.ex[i] = true; var h = v.exemple(i); v.ui.ex[i] = false; D.plan.innerHTML = '<div class="tfi-pl exemple"><button type="button" class="tfi-r x" data-tfi="ferme" aria-label="Fermer">' + ICO.x + '</button><div class="tfd">' + h + '</div></div>'; D.plan.hidden = false; Son.tic(); }
  function agrandir(g) { var z = document.createElement('div'); z.className = 'tfd-zoom'; z.innerHTML = '<button type="button" class="tfd-zoom-x" aria-label="Fermer">✕</button><p class="tfd-zoom-a">Fais glisser pour voir tout le graphique</p>' + g.querySelector('svg').outerHTML; z.onclick = function () { z.remove(); }; document.body.appendChild(z); z.scrollLeft = z.scrollWidth; }
  function retour() { clearTimeout(E.auto); if (E.phase === 'pause' && E.finPause) return E.finPause(); if (/question|finale|etape|verrou|halte/.test(E.phase)) { sauver(); return titre(true); } if (S.seul) return sortir(); hub(); }
  var ACT = T.ACT = {
    entrer: function (b) { var v = b.getAttribute('data-v'), s = S.semaine; if (!S.seul || !PONT.ok || PONT.plein) return entrer(s, v); b.disabled = true; plein(true, function () { entrer(s, v); }); }, retourClement: function () { annuler(); resultat(); }, sem: function (b) { Son.tic(); choisir(+b.getAttribute('data-s')); }, plus: function () { Son.tic(); choisir(S.semaine + 1); }, moins: function () { Son.tic(); choisir(S.semaine - 1); },
    partir: function () { var p = premiere(); if (p.fini) return finale(); allerEtape(p.i); }, lire: function () { allerEtape(0); }, plan: ouvrirPlan, ferme: fermerPlan, hub: function () { hub(); }, suite: function (b) { allerEtape(+b.getAttribute('data-i')); }, finpause: function () { if (E.finPause) E.finPause(); },
    etape: function (b) { allerEtape(+b.getAttribute('data-i'), { bref: true }); }, finale: function () { fermerPlan(); finale(); }, repause: function () { fermerPlan(); var i = E.i, av = E.phase; pause(function () { av === 'question' ? (phase('question'), scene(''), montrer(E.q, true)) : titre(true); }); }, reouv: function () { fermerPlan(); montage(); },
    retirer: function (b) { b.disabled = true; P().api('defiRetirer', { jeton: P().jeton(), semaine: E.s, volet: E.v }).then(function (r) { b.disabled = false; if (!r.ok) return P().toast(r.erreur || 'Impossible pour le moment.', true); var it = S.items[E.cle]; it.statut = 'brouillon'; it.envoye = ''; P().toast('Ton travail est de nouveau modifiable. Pense à le renvoyer.'); entrer(E.s, E.v); }); },
    fermer: function () { sortir(); }, simple: function () { sauver(); versSimple(); }
  };
  function clavier(e) {
    if (!D.racine || D.racine.hidden) return; var t = e.target, saisie = t && /INPUT|TEXTAREA/.test(t.tagName);
    if (e.key === 'Escape') { if (!D.plan.hidden) return fermerPlan(); if (E.phase === 'pause' && E.finPause) return E.finPause(); return; } if (!D.plan.hidden) return;
    if (E.phase === 'question') { if (e.key === 'Enter' && (!t || t.tagName !== 'TEXTAREA' || e.ctrlKey || e.metaKey) && !(t && t.tagName === 'BUTTON')) { e.preventDefault(); return suivant(); } if (saisie) return; if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); return suivant(); } if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); return precedent(); } if (/^[1-9]$/.test(e.key)) { var b = document.querySelectorAll('#tfi-form .tfi-actif.puces .puce,#tfi-form .tfi-actif .puce,#tfi-form .tfi-actif.tfd-duel button,#tfi-form .tfi-actif .tfd-duel button')[+e.key - 1]; if (b) b.click(); } return; }
    if (E.phase === 'hub') { if (e.key === 'ArrowRight') { Son.tic(); choisir(S.semaine + 1); } else if (e.key === 'ArrowLeft') { Son.tic(); choisir(S.semaine - 1); } return; }
    if ((e.key === 'Enter' || e.key === ' ') && E.saute && !(t && t.tagName === 'BUTTON')) { e.preventDefault(); var s = E.saute; E.saute = null; s(); }
  }

  /* ---------- version simple, et départ ---------- */
  function versSimple(auto) { if (auto !== 'auto') memo('simple', 1); plein(false); fermerPlan(); M.stop(); Son.musique(null); annuler(); D.racine.hidden = true; dansLecon(); document.documentElement.classList.remove('tfi-actif-page'); TFD0.ouvrir(T.hote); bouton(); if (P().signaler) P().signaler(); }
  /* la version classique enregistre 0,5 à 1,2 s après la dernière frappe : on attend qu'elle ait fini avant de changer de vue */
  function sauverSimple(f) { var n = 0; (function voir() { var sale = S.enCours || Object.keys(S.items).some(function (k) { return S.items[k].sale; }); if (!sale || n++ > 12) return f(); setTimeout(voir, 250); })(); }
  function bouton() { if ($('tfi-revenir')) return; var b = document.createElement('button'); b.id = 'tfi-revenir'; b.type = 'button'; b.textContent = 'Passer en immersion'; b.onclick = function () { memo('simple', 0); b.remove(); sauverSimple(function () { T.ouvrir(T.hote); }); }; T.hote.parentNode.insertBefore(b, T.hote); }
  function lireParams() { var q = {}, s = window.TF_PARAMS || {}; Object.keys(s).forEach(function (k) { q[k] = String(s[k]); }); S.q = q; S.seul = q.seul === '1' && parseInt(q.semaine || q.s, 10) > 0; }
  function depart() { var q = S.q, s = parseInt(q.semaine || q.s, 10); if (s >= 1 && s <= 12) { S.semaine = s; S.volet = q.volet === 'livrable' ? 'livrable' : 'defi'; return; } for (var i = 1; i <= (S.ouvertes || 12); i++) { if (!fige(item(i, 'defi')) || !fige(item(i, 'livrable'))) { S.semaine = i; return; } } S.semaine = 1; }
  T.ouvrir = function (hote) {
    T.hote = hote; if (!D.racine) construirePage(); D.racine.hidden = false; document.documentElement.classList.add('tfi-actif-page');
    if (!M.pret) { M.sobre = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; if (M.canvas === D.gl) { var neuf = D.gl.cloneNode(false); D.gl.parentNode.replaceChild(neuf, D.gl); D.gl = neuf; } if (!M.init(D.gl)) { versSimple('auto'); return; } M.perdu = function () { sauver(); versSimple('auto'); }; }
    M.noir = 1; M.marche(); lireParams(); E.vue = null; phase('charge'); dansLecon(); D.retour.hidden = D.menu.hidden = true; scene('<div class="tfi-ch"><p>Haute Précision</p></div>');
    var go = function () { depart(); if (P().signaler) P().signaler(); if (S.seul) { accueilSeul(); } else hub(true); };
    if (S.charge) return go();
    P().api('defis', { jeton: P().jeton() }).then(function (r) { if (!r.ok) { scene('<div class="tfi-ch"><h1>Impossible de charger tes défis</h1><p>' + esc(r.erreur || 'Réessaie dans un instant.') + '</p></div>'); return; } S.items = {}; (r.items || []).forEach(function (it) { S.items[cle(it.semaine, it.volet)] = it; }); S.qcm = r.qcm && typeof r.qcm === 'object' ? r.qcm : null; S.grilles = r.grilles || []; S.ouvertes = Math.min(12, r.ouvertes || 12); S.charge = true; go(); });
  };
  /* une seule page (leçon) : la porte d'entrée, posée dans la leçon ; « Entrer » passe en plein écran */
  function accueilSeul() {
    var s = S.semaine, v = S.volet, r = resume(s, v), st = r.it.statut, w = window.TFD_SEMAINES[s][v]; E.vue = null; phase('titre'); E.accueil = true; D.retour.hidden = D.menu.hidden = true; D.rubis.innerHTML = ''; D.fil.innerHTML = ''; M.calme = false; M.noir = 1; M.prog = r.p; M.ambiance(SC[cle(s, v)].amb);
    var idx = []; for (var k = 0; k < 12; k++) idx[k] = k === s % 12 ? 1 : 0.12;
    former({ b: F.montre({ y: 5, r: 4.4, index: idx, heure: s / 12 * TAU, minute: 0, rubis: Math.round(r.p * 5) }), cam: { a: 0.3, e: 0.05, r: 19, x: 0, y: 5, z: 0, f: 36 } }, { duree: 1.6, etale: 0.9 });
    scene('<div class="tfi-tt"><p class="tfi-k">Semaine ' + s + ' · ' + NOM[v] + '</p><h1>' + esc(w.titre) + '</h1><div class="tfi-bt"><button type="button" class="tfi-or" data-tfi="entrer" data-v="' + v + '">' + (st === 'corrige' ? 'Voir le retour de Clément' : st === 'envoye' ? 'Relire' : st || r.p > 0 ? 'Reprendre' : 'Entrer') + '</button></div><p class="tfi-mini">' + (st === 'corrige' ? 'Noté ' + r.t : st === 'envoye' ? 'Envoyé à Clément' : (r.p > 0 ? 'Rempli à ' + Math.round(r.p * 100) + ' %. ' : '') + 'Mets le son : c’est mieux avec.') + '</p></div>', 'entre');
  }
  function sortir() { sauver(); annuler(); fermerPlan(); Son.etouffer(0); Son.musique(null); etiquettes([]); if (T.auFermer) T.auFermer(); plein(false, accueilSeul); }

  /* ---------- dans une leçon : hauteur du cadre, plein écran, image arrêtée hors de l'écran ---------- */
  function dansLecon() { var h = document.documentElement; h.classList.toggle('tfi-lecon', !!(PONT.ok && D.racine && !D.racine.hidden)); if (P() && P().signaler) P().signaler(); if (h.classList.contains('tfi-lecon') && !PONT.oeil && 'IntersectionObserver' in window) { PONT.oeil = new IntersectionObserver(function (l) { if (D.racine.hidden || !M.pret) return; if (PONT.plein || l[l.length - 1].isIntersecting) M.marche(); else M.stop(); }); PONT.oeil.observe(D.racine); } }
  function plein(on, suite) {
    var fini = false, t; function ok() { if (fini) return; fini = true; clearTimeout(t); if (suite) setTimeout(suite, 30); }
    if (!PONT.ok || !PONT.dire || !!PONT.plein === !!on) return ok();
    PONT.auPlein = function (etat) { PONT.plein = etat; if (etat && M.pret && !D.racine.hidden) M.marche(); if (etat === !!on) ok(); }; PONT.dire({ tfPlein: !!on }); t = setTimeout(ok, 700);
  }
  PONT.auClavier = function (n) { if (D.racine) D.racine.style.setProperty('--clav', Math.max(0, n) + 'px'); };
  T.etat = E; T.aller = { hub: hub, choisir: choisir, entrer: entrer, etape: allerEtape, montrer: montrer, suivant: suivant, precedent: precedent, titre: titre, finale: finale, pause: pause, celebration: celebration, resultat: resultat, montage: montage, decouper: decouper, complete: complete, construire: construire };
  T.installer = function (base) {
    K = window.TFD_CORE; TFD0 = base || window.TFD; S = TFD0._etat; var c = {}; Object.keys(TFD0).forEach(function (k) { c[k] = TFD0[k]; });
    c.ouvrir = function (hote) { if (memo('simple')) { T.hote = hote; if (!D.racine) { construirePage(); D.racine.hidden = true; } TFD0.ouvrir(hote); bouton(); return; } T.ouvrir(hote); }; if (!base) window.TFD = c;
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && S.charge) sauver(); }); window.addEventListener('beforeunload', function () { if (S.charge) sauver(); });
    return c;
  };
})(window.TFI);
