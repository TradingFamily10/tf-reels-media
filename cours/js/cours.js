/* Trading Family, l'accompagnement immersif : ce fichier habille les leçons sans les modifier.
   window.__tfImm = { base, cle } est posé par le bloc « tf:immersion » du cours. */
import { TABLE } from './table.js';
const CFG = window.__tfImm, B = CFG.base, D = document, H = D.documentElement, W = window;
/* « Démarrer ici » : ses leçons sont ajoutées à la table, et CFG.sauf liste celles qui ont déjà leur propre décor */
if (CFG.lecons) for (const id in CFG.lecons) TABLE[id] = CFG.lecons[id];
const memo = (k, v) => { try { if (v === undefined) return localStorage.getItem('tfi_' + k); localStorage.setItem('tfi_' + k, v); } catch (e) { return null; } };
const el = (t, a = {}, h = '') => { const e = D.createElement(t); for (const k in a) e.setAttribute(k, a[k]); e.innerHTML = h; return e; };
const doux = matchMedia('(prefers-reduced-motion:reduce)').matches, webgl = (() => { try { const c = D.createElement('canvas').getContext('webgl2'); if (!c) return false; const x = c.getExtension('WEBGL_debug_renderer_info'), n = x ? c.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''; c.getExtension('WEBGL_lose_context')?.loseContext(); return !/swiftshader|software|llvmpipe|basic render/i.test(n) || CFG.force; } catch (e) { return false; } })();
const encore = f => f(0).catch(() => new Promise(r => setTimeout(r, 1500)).then(() => f(1)));
const imp = n => encore(k => import(`${B}js/${n}.js${k ? '?r=1' : ''}`)), prend = n => encore(k => fetch(B + n + (k ? '?r=1' : '')).then(r => { if (!r.ok) throw new Error(n + ' ' + r.status); return r; }));
/* la montre : une pièce par semaine terminée (ouverture, entraînement, défi, livrable), lue dans le vrai sommaire du cours */
const PIECES = ['la platine', 'le barillet', 'la roue de centre', 'la roue moyenne', 'la roue de seconde', 'la roue d’échappement', 'l’ancre', 'le grand pont', 'le balancier', 'le pont du balancier', 'le cadran', 'la lunette et les aiguilles'];
const ETAPES = {}; for (const id in TABLE) if (TABLE[id].sem && 'oedl'.includes(TABLE[id].fam)) (ETAPES[TABLE[id].sem] = ETAPES[TABLE[id].sem] || []).push(id);
const acquis = CFG.acquis || (() => { const o = []; for (let s = 1; s <= 12; s++) o[s] = ETAPES[s].every(id => D.querySelector(`li.SIO-course-modules-list__lecture--completed a[href$="/lecture/${id}"]`)); return o; });
const E = { id: 0, ld: null, amb: null, doc: null, son: null, ov: null, gaps: [] }; CFG.E = E;
const lecon = () => { const m = location.pathname.match(/\/course\/[^/]+\/lecture\/(\d+)/), id = m ? +m[1] : 0; return CFG.sauf && CFG.sauf.includes(id) ? 0 : id; };
const cadre = () => D.querySelector('.SIO-course-lecture__container iframe[data-test-id="course-lecture-iframe"], .SIO-course-lecture__container iframe[srcdoc]');
const natif = n => D.querySelector(`.SIO-course__button--${n}`);
const nomDe = id => { const a = D.querySelector(`li.SIO-course-modules-list__lecture a[href$="/lecture/${id}"]`); if (!a) return ''; const w = D.createTreeWalker(a, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.data.trim() && !n.parentElement.closest('svg')) return n.data.trim(); return ''; };

/* ---------- la barre, le sommaire, la vue simple ---------- */
const css = el('link', { rel: 'stylesheet', href: B + 'cours.css' });
const I = { som: '<path d="M4 7h16M4 12h11M4 17h16"/>', av: '<path d="M14.5 5.5L8 12l6.5 6.5"/>', ap: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>', son: '<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z" fill="currentColor"/><path class="on" d="M15 9.2a4 4 0 0 1 0 5.6M17.6 6.8a7.4 7.4 0 0 1 0 10.4"/><path class="off" d="M15.5 9.5l5 5m0-5l-5 5"/>', sec: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.2V12l3.2 2"/>', vue: '<path d="M3.5 6.5h17v11h-17zM3.5 10h17"/>' };
const ic = k => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
const barre = el('div', { id: 'tfi-barre', role: 'navigation', 'aria-label': 'Navigation de la leçon' }, `<div class="gau"><img src="${B}logo.png" alt="" width="34" height="34"><button data-a="som" aria-label="Ouvrir le sommaire">${ic('som')}<span>Sommaire</span></button></div><div class="mil"><button data-a="av" aria-label="Leçon précédente">${ic('av')}</button><b></b><button data-a="ap" aria-label="Leçon suivante">${ic('ap')}</button></div><div class="act"><button data-a="sec" aria-label="Une seconde : la notion en voix off">${ic('sec')}<span>Une seconde</span></button><button data-a="son" aria-pressed="false" aria-label="Son">${ic('son')}<span>Son</span></button><button data-a="vue" aria-label="Revenir à la vue simple">${ic('vue')}<span>Vue simple</span></button></div><i class="fil"></i>`);
let fond = el('canvas', { id: 'tfi-fond', 'aria-hidden': 'true' }); const ombre = el('div', { id: 'tfi-ombre' }), rappel = el('button', { id: 'tfi-rappel' }, 'Vue immersive'), titre = el('div', { id: 'tfi-titre', 'aria-hidden': 'true' }), piece = el('div', { id: 'tfi-piece', 'aria-hidden': 'true' });
const bs = a => barre.querySelector(`[data-a="${a}"]`);
D.body.append(ombre, barre, rappel, titre, piece);
const simple = () => memo('cours') === 'simple';
function vue(s) { memo('cours', s ? 'simple' : 'immersive'); if (s) { quitterVue(); E.id = 0; tour(); } else { E.id = 0; tour(); } }
barre.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const a = b.dataset.a; if (a === 'som') H.classList.toggle('tfi-som'); if (a === 'av') aller('previous-lecture'); if (a === 'ap') aller('next-lecture'); if (a === 'vue') vue(true); if (a === 'son') sonner(); if (a === 'sec') seconde(); });
ombre.onclick = () => H.classList.remove('tfi-som'); rappel.onclick = () => vue(false);
D.addEventListener('click', e => { if (H.classList.contains('tfi-som') && e.target.closest('li.SIO-course-modules-list__lecture a')) { H.classList.remove('tfi-som'); partir(); } if (H.classList.contains('tfi') && e.target.closest('.SIO-course__button--next-lecture,.SIO-course__button--previous-lecture')) partir(); }, true);
W.addEventListener('keydown', e => { if (e.key === 'Escape') { H.classList.remove('tfi-som'); if (E.pause) E.pause(); } });
function aller(n) { const b = natif(n); if (b && !b.disabled) b.click(); }
function partir() { if (E.amb && !doux) { E.amb.depart(); fx('souffle', .8); } }

/* ---------- le son : éteint tant que le membre ne l'allume pas ---------- */
async function son() { if (!E.son) { const { Son } = await imp('son'); E.son = new Son(); E.son.base = B; E.son.on = memo('son') === '1'; } return E.son; }
const fx = (n, v, p) => { if (E.son && E.son.on && E.son.c) E.son.fx(n, v, p); };
const muet = () => TABLE[E.id] && (TABLE[E.id].fam === 'p' || E.doc && E.doc.querySelector('video,iframe[src*="youtu"],iframe[src*="vimeo"]'));
async function sonner(f) { const s = await son(); s.ouvrir(); if (f !== undefined ? s.on !== f : true) s.bascule(); memo('son', s.on ? '1' : '0'); bs('son').setAttribute('aria-pressed', s.on); s.musique(s.on && !muet() ? 'calme' : null, .20, 1.2); if (s.on) s.fx('coup', .5); }
const reveil = async () => { if (memo('son') === '1' && !simple() && lecon() && !(E.son && E.son.c)) { const s = await son(); s.on = true; s.ouvrir(); bs('son').setAttribute('aria-pressed', true); if (!E.ov) s.musique(muet() ? null : 'calme', .20, 2); } };
D.addEventListener('pointerdown', reveil, { passive: true });

/* ---------- une seconde : la page s'efface, la notion se dessine pendant que la voix parle ---------- */
async function seconde() {
  const t = TABLE[E.id]; if (!t || !t.sem || E.pause) return; const k = 's' + t.sem, [{ SCH, MOTS, Atelier }, s] = await Promise.all([imp('pauses'), son()]); s.ouvrir(); const avant = s.on; if (!s.on) { s.bascule(); } s.musique('calme', .15, .8); s.fx('coup', .6);
  const o = el('div', { id: 'tfi-sec', role: 'dialog', 'aria-label': 'Une seconde' }, '<canvas></canvas><p></p><button>Reprendre la leçon</button>'), cv = o.querySelector('canvas'), c = cv.getContext('2d'), p = o.querySelector('p'); D.body.append(o); H.classList.add('tfi-arret'); aide(false); requestAnimationFrame(() => o.classList.add('vu'));
  const A = new Atelier(), M = MOTS[k], ph = []; SCH[k](A); let g = []; M.m.forEach(x => { g.push(x); if (/[.:,]$/.test(x[0]) && g.length > 1 && (/[.:]$/.test(x[0]) || g.length > 4)) { ph.push(g); g = []; } }); if (g.length) ph.push(g); await D.fonts.load('italic 500 40px "Bodoni Moda Variable"').catch(() => 0);
  let fini = false, cur = -1, t0 = 0; const fin = E.pause = () => { if (fini) return; fini = true; E.pause = null; s.tait(); if (!avant) s.bascule(); s.musique(avant && !muet() ? 'calme' : null, .20, 1); o.classList.remove('vu'); H.classList.remove('tfi-arret'); aide(true); setTimeout(() => o.remove(), 700); }; o.querySelector('button').onclick = fin;
  const v = await s.voix(k); if (fini) return; t0 = s.c.currentTime; const t1 = performance.now();
  const b = () => { if (fini) return; requestAnimationFrame(b); const tp = (performance.now() - t1) / 1000; let t = v ? s.c.currentTime - t0 : tp; if (v && tp > 1.5 && t < .05) t = tp; const w = innerWidth, h = innerHeight, q = Math.min(devicePixelRatio || 1, 2), port = h > w; if (cv.width !== Math.round(w * q) || cv.height !== Math.round(h * q)) { cv.width = Math.round(w * q); cv.height = Math.round(h * q); } c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); A.temps(c, t, { x: w * .04, y: h * .07, w: w * .92, h: h * (port ? .62 : .72) }); let i = 0; while (i < ph.length - 1 && ph[i + 1][0][1] <= t + .08) i++; if (i !== cur) { cur = i; p.innerHTML = ph[i].map(([m, z]) => `<span data-t="${z}">${m}</span>`).join(' '); } p.querySelectorAll('span').forEach(z => z.classList.toggle('dit', +z.dataset.t <= t + .05)); if (t > M.d + 1.6) fin(); }; b();
}

/* ---------- l'intérieur de la leçon : fonds effacés, respirations, apparitions ---------- */
const DEDANS = `html,body{background:transparent!important}
#app{max-width:var(--tfi-l,1160px)!important;margin-left:auto!important;margin-right:auto!important;padding:0 20px!important;box-sizing:border-box}
[data-tfi-nu]::before,[data-tfi-nu]::after{display:none!important}
[data-tfi-nu]{background:transparent!important;border-color:transparent!important;box-shadow:none!important}
.tf3-foot,.tfk-foot{background-image:none!important;border-color:transparent!important}
.tf3-sec,.tfl-sec,.tf3-foot,.tff-som,.tfk-foot,.tfv,#tfb .foot,#tfb .tfk-x>.tfp,#tf-analyseur,#tf-gf-video,#tf-gf-vps,.tfq .foot,#tfm-list,.tfm-legal,[data-tfi-plaque]{background-color:rgba(8,7,5,.88)!important;box-shadow:0 0 46px 40px rgba(8,7,5,.88)!important;border-radius:26px}
.tfx3 .tf3-hero,.tfk-hero,.k-hero,.m-hero{min-height:var(--tfi-h)!important}
iframe{background-color:rgba(10,9,6,.9)}
.m-hero{background:none!important}
.tfx3 .tf3-hero,.tfk-hero,.m-hero{display:flex!important;flex-direction:column;justify-content:center}
.tfx3 .tf3-hero,.tfk-hero,#tfb .hero{background:none!important;overflow:visible!important}.tfx3,.tfk-x,[data-tfi-nu]{overflow:visible!important}body{overflow:hidden!important}
.tfx3 .tf3-hero::before,.tfk-x .tfk-hero::before,.tfm .m-hero::before,#tfb .hero::before{content:""!important;display:block!important;position:absolute!important;width:auto!important;height:auto!important;inset:-6% 32% 0 -26%!important;opacity:1!important;transform:none!important;animation:none!important;transition:none!important;background:radial-gradient(closest-side,rgba(8,7,5,.92) 40%,rgba(8,7,5,.6) 68%,transparent)!important}
.tf3-top,.tfk-top,.k-hero .k-top,.m-hero .m-top{display:none!important}
.tf3-orn{min-height:calc(var(--tfi-h)*var(--tfi-air,.46))!important;display:flex!important;flex-wrap:wrap;align-items:center;justify-content:center;position:relative}
[data-tfi-air]{margin-top:calc(var(--tfi-h)*var(--tfi-air,.46))!important}
[data-tfi-bloc]{transition:opacity .9s ease,transform 1.15s cubic-bezier(.16,.84,.3,1)!important}
[data-tfi-bloc="avant"]{opacity:0!important;transform:perspective(1400px) translate3d(0,90px,-120px) rotateX(7deg)!important}
.tf3-foot{border-radius:26px}.tf3-hero .tfp,.tfk-hero .tfp{background:rgba(8,7,5,.76)!important}
[data-tfi-montre] .tf3-dialw{visibility:hidden!important}[data-tfi-montre] .tf3-nav{background:rgba(9,8,6,.86)!important}[data-tfi-montre] .tf3-nav a:not([aria-current]){color:#CFC6B4!important}#tfb .top{display:none!important}#tfb .hero{position:relative!important;min-height:calc(var(--tfi-h)*.8)!important}#tfb>div>.tfk-x:first-of-type{padding-top:92px!important}
#tfb .list{--tfi-air:.2}#tfb .list>:not(.tffc-rel){background-color:rgba(10,9,6,.94)!important}#tfb .tffc-rel{background:radial-gradient(closest-side,rgba(8,7,5,.92) 45%,transparent)!important;border-color:transparent!important}
.tff-rl{background:rgba(8,7,5,.72)!important;box-shadow:0 0 38px 26px rgba(8,7,5,.72)!important;border-radius:40px}
#tfb .hero::before{z-index:-1!important;inset:-14px -10px!important;border-radius:26px;background:rgba(8,7,5,.8)!important;box-shadow:0 0 40px 26px rgba(8,7,5,.8)!important}#tfb .hero{isolation:isolate}
.tfi-inv{display:inline-flex;align-items:center;gap:14px;padding:16px 26px 16px 18px;border-radius:99px;border:1px solid rgba(235,203,139,.55);background:rgba(10,8,5,.72);color:#F3ECDC;font:500 17px/1.2 "Archivo Variable",Archivo,system-ui,sans-serif;cursor:pointer;flex:0 0 auto;margin:auto}
.tfi-inv:hover{background:#EBCB8B;color:#15110a}.tfi-inv span{text-align:left}.tfi-inv svg{width:30px;height:30px;color:#EBCB8B}.tfi-inv:hover svg{color:#15110a}.tfi-inv small{display:block;font-size:14px;opacity:.75;margin-top:3px}
.tfi-inv.or{background:#EBCB8B;color:#15110a;border-color:#EBCB8B;font-size:19px;padding:20px 34px}.tfi-inv.or:hover{background:#F6DFA9}
@media (max-width:760px){#app{padding:0!important}.tfx3 .tf3-hero,.tfk-hero,.m-hero,.k-hero{padding-top:78px!important}.tfx3 .tf3-hero::before,.tfk-x .tfk-hero::before,.tfm .m-hero::before{inset:0 -20px!important;background:linear-gradient(180deg,transparent,rgba(8,7,5,.82) 9%,rgba(8,7,5,.74) 42%,transparent 66%)!important}.tf3-sec,.tfl-sec,[data-tfi-plaque]{box-shadow:0 0 30px 22px rgba(8,7,5,.86)!important;background-color:rgba(8,7,5,.86)!important}}
@media (prefers-reduced-motion:reduce){[data-tfi-bloc]{transition:none!important}}`;
const GRAND = '.tf3-hero,.tfk-hero,.k-hero,.m-hero,#tfb .hero';
function habiller(d) {
  E.doc = d; E.vus = new Set(); if (!d.getElementById('tfi-dedans')) { const s = d.createElement('style'); s.id = 'tfi-dedans'; s.textContent = '@media screen{' + DEDANS + '}'; d.addEventListener('pointerdown', reveil, { passive: true }); d.head.append(s); } mesurer(); nettoyer(); const t = TABLE[E.id], air = innerWidth < 700 ? .34 : .46; d.documentElement.style.setProperty('--tfi-air', t.fam === 'e' ? .22 : air); if ('xp'.includes(t.fam)) d.documentElement.style.setProperty('--tfi-l', '1400px'); poser3(); reveler(); E.ld.dataset.tfiPret = ''; if (!d.querySelector(GRAND)) { const a = d.querySelector('#app'); if (a) a.style.setProperty('padding-top', '84px', 'important'); }
}
/* rien de tout cela n'est enregistré : seul l'affichage de la page ouverte change */
function nettoyer() {
  const d = E.doc; if (!d || !d.body) return; const w = (d.querySelector('#app') || d.body).clientWidth, h = d.documentElement.scrollHeight, ex = 'IFRAME VIDEO CANVAS SVG IMG BUTTON TABLE'; const va = (e, n) => { for (const k of e.children) { if (ex.includes(k.tagName.toUpperCase()) || 0) continue; const r = k.getBoundingClientRect(); if (r.width < w * .8 || r.height < Math.min(h * .4, 2600)) continue; if (k.dataset.tfiNu === undefined && !k.matches('.tf3-sec,.tfl-sec')) k.dataset.tfiNu = ''; if (n < 18) va(k, n + 1); } }; const a = d.querySelector('#app') || d.body; va(a, 0); a.querySelectorAll('.tf3-hero,.tfk-hero,.tf3-body,.tfx3,.tfk-x,#tfb,#tfb>div,#tfk,.k-hero,.tfm,.m-hero').forEach(e => { e.dataset.tfiNu = ''; }); a.querySelectorAll('.sc-bqiQyc,section > div:first-child:empty').forEach(e => { if (e.getBoundingClientRect().height > 400) e.dataset.tfiNu = ''; });
}
function poser3() {
  const d = E.doc, t = TABLE[E.id], q = s => [...d.querySelectorAll(s)]; const outil = q('#tfr,#tfsa,#tfau,#tfss,#tfcp,#tfa,.tfq,#tf-plans-wrap'); outil.forEach(e => { if (e.dataset.tfiAir === undefined && e.previousElementSibling && t.fam !== 'e') e.dataset.tfiAir = ''; if (!e.matches('.tfq')) e.dataset.tfiPlaque = ''; });
  q('.tfl > .tfl-sec').forEach((b, i) => { if (b.offsetHeight && b.dataset.tfiAir === undefined) b.dataset.tfiAir = ''; }); const cartes = q('#tfb .list > *'); cartes.forEach(b => { if (b.dataset.tfiAir === undefined && b.offsetHeight > 200) b.dataset.tfiAir = ''; }); const blocs = [...q('.tf3-sec,.tfl-sec,.m-sec').filter(b => b.offsetHeight), ...cartes, ...q('.tffr-track > *:not(.tffr-rail)'), ...q('#tfk > section:not(.k-hero) > .k-w'), ...q('#tfb .syn,#tfb .steps')]; blocs.forEach(b => { if (b.dataset.tfiBloc !== undefined || E.vus.has(b)) return; E.vus.add(b); if (!b.matches('.tf3-sec,.tfl-sec') && b.closest('#tfk,#tfb,.tfm') && !cartes.includes(b)) b.dataset.tfiPlaque = ''; if (!doux && ecran(b).haut > innerHeight * .92) b.dataset.tfiBloc = 'avant'; });
  if (t.sem && 'or'.includes(t.fam) && !d.querySelector('.tfi-inv')) { const g = q('.tf3-orn'), o = g[Math.floor(g.length / 2)]; if (o) { const b = d.createElement('button'); b.className = 'tfi-inv'; b.type = 'button'; b.innerHTML = ic('sec') + '<span>Une seconde<small>La notion de la semaine, dessinée et dite en voix off</small></span>'; b.onclick = seconde; o.append(b); } }
  if (t.fam === 'e' && !d.querySelector('.tfi-inv')) { const o = q('.tf3-hero')[0]; if (o) { const b = d.createElement('button'); b.className = 'tfi-inv or'; b.type = 'button'; b.textContent = 'Entrer dans l’entraînement immersif'; b.onclick = () => entrer(E.id, true); b.style.margin = '26px auto 40px'; o.append(b); } }
}
const cadran = () => { const c = E.doc && E.doc.querySelector('.tf3-dialw'); if (!c) return null; const x = ecran(c), f = E.ld.getBoundingClientRect(); return { x: f.left + x.r.left, y: x.haut, w: x.r.width, h: x.r.height }; };
let dit = ''; function montrer() {
  const t = TABLE[E.id], a = acquis(), k = a.join(), A = E.amb; if (A && A.etat && k !== E.ak) { if (E.ak !== undefined) A.etat(a); E.ak = k; }
  if (E.doc) { const v = !!(A && A.pret && t && t.fam === 'o'); if (v !== ('tfiMontre' in E.doc.documentElement.dataset)) { if (v) E.doc.documentElement.dataset.tfiMontre = ''; else delete E.doc.documentElement.dataset.tfiMontre; } }
  const rec = !!(A && t && t.sem && 'ol'.includes(t.fam)); H.classList.toggle('tfi-recit', rec); if (!rec) { piece.classList.remove('vu'); return; } const n = a.filter(Boolean).length, p = PIECES[t.sem - 1], pl = t.sem === 12, m = a[t.sem] ? `<small>Pièce ${t.sem} sur 12</small><b>${p[0].toUpperCase() + p.slice(1)}, ${pl ? 'posées' : /^(le|l’)\b/.test(p) && !/^l’ancre/.test(p) ? 'posé' : 'posée'}</b><span>${n === 12 ? 'Tes douze semaines sont terminées : ta montre est complète.' : `Ta montre compte ${n} pièce${n > 1 ? 's' : ''} sur 12.`}</span>` : `<small>Pièce ${t.sem} sur 12</small><b>${p[0].toUpperCase() + p.slice(1)}</b><span>Elle${pl ? 's se posent' : ' se pose'} dans ta montre quand les 4 étapes de ta semaine ${t.sem} sont terminées.</span>`; if (m !== dit) { dit = m; piece.innerHTML = m; }
}
const ecran = e => { const f = E.ld.getBoundingClientRect(), r = e.getBoundingClientRect(); return { haut: f.top + r.top, bas: f.top + r.bottom, r }; };
function mesurer() { if (E.doc) E.doc.documentElement.style.setProperty('--tfi-h', innerHeight + 'px'); }

/* ---------- au fil du défilement ---------- */
let pretCss = false, dernier = 0, hautAv = 0;
function reveler() { if (!E.doc || !E.ld) return; try { for (const b of E.doc.querySelectorAll('[data-tfi-bloc="avant"]')) if (ecran(b).haut < innerHeight * .93) { b.dataset.tfiBloc = 'la'; setTimeout(() => b.removeAttribute('data-tfi-bloc'), 1300); } } catch (e) { } }
function suivre() {
  if (!E.doc) return; const m = Math.max(1, H.scrollHeight - innerHeight), y = scrollY; if (E.amb) E.amb.defile(y / m); if (E.gaps && E.amb) { let q = 0; const f = E.ld.getBoundingClientRect().top, h = innerHeight; for (const [a, b, p] of E.gaps) q += Math.max(0, Math.min(h, f + b) - Math.max(0, f + a)) * p; const bas = (f + E.ld.offsetHeight); q += Math.max(0, h - bas); E.amb.clair = Math.min(1, q / h * 1.35); } const pv = !!(E.amb && E.amb.recit && E.amb.V && E.amb.V.fin > .75); piece.classList.toggle('vu', pv); if (pv) { const b = innerWidth <= 1100 && D.querySelector('.SIO-course-lecture__container>div>div:last-child button'); piece.style.top = b ? Math.max(90, Math.min(innerHeight * .58, b.getBoundingClientRect().top - piece.offsetHeight - 22)) + 'px' : ''; } barre.style.setProperty('--p', y / m); if (Math.abs(y - hautAv) > 6) { barre.classList.toggle('loin', y > hautAv && y > 160); hautAv = y; } const n = performance.now(); if (n - dernier < 90) return; dernier = n; reveler();
}
function portes() { if (!E.doc || !E.amb) return; E.gaps = [...E.doc.querySelectorAll('.tf3-orn,[data-tfi-air],' + GRAND)].filter(e => e.offsetHeight).map(e => { const r = e.getBoundingClientRect(); return e.dataset.tfiAir !== undefined ? [r.top - innerHeight * .4, r.top, 1] : [r.top, r.bottom, e.matches('.tf3-orn') ? 1 : .62]; }); const m = Math.max(1, H.scrollHeight - innerHeight), l = [...E.doc.querySelectorAll('.tf3-orn,[data-tfi-air]')].filter(e => e.offsetHeight).map(e => { const c = ecran(e), mi = e.matches('.tf3-orn') ? (c.haut + c.bas) / 2 : c.haut - innerHeight * .2; return (mi + scrollY - innerHeight / 2) / m; }).filter(f => f > .01 && f < .985); E.amb.placer(l, m / (innerHeight * 9)); }

/* ---------- l'entraînement en plein écran ---------- */
async function paquet(sem) { const b = new Uint8Array(await (await prend(`paquets/s${sem}.bin`)).arrayBuffer()), k = await crypto.subtle.importKey('raw', Uint8Array.from(atob(CFG.cle), c => c.charCodeAt(0)), 'AES-GCM', false, ['decrypt']); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, k, b.slice(12)))); }
async function entrer(id, voulu) {
  if (E.ov || !E.doc) return; const t = TABLE[id]; if (!voulu && vuS('sorti' + id)) return; E.ov = 1; try {
    const [{ lire }, G, h] = await Promise.all([imp('lecon'), paquet(t.sem), prend('index.txt').then(r => r.text())]); const lis = () => { const x = E.doc && lire(E.doc); return x && (x.e || x.g).sem === t.sem ? x : null; }; let L = lis(), n = 0; while (!L && n++ < 30 && lecon() === id) { await new Promise(r => setTimeout(r, 300)); L = lis(); } if (!L || lecon() !== id) { E.ov = null; return; }
    const o = el('iframe', { id: 'tfi-ov', allow: 'autoplay; fullscreen', title: 'Entraînement immersif' }); CFG.jeu = { decor: v => { const A = E.amb, ok = !!(v && A && A.pret && E.ov); H.classList.toggle('tfi-decor', ok); if (A) A.pause = !ok && H.classList.contains('tfi-plein'); return ok; }, sem: t.sem, lots: L, graph: G, film: G.film, quitter: () => { vuS('sorti' + id, 1); fermer(); }, pret: () => { if (E.ov !== o) return; o.classList.add('vu'); H.classList.add('tfi-plein'); aide(false); if (E.amb && !H.classList.contains('tfi-decor')) E.amb.pause = true; if (E.son && E.son.c) E.son.musique(null, 0, .6); attente(false); o.focus(); } }; o.srcdoc = h.replace('<head>', `<head><base href="${B}"><script>window.TFI=parent.__tfImm.jeu<\/script>`); attente(true); E.ov = o; D.body.append(o); setTimeout(() => { if (E.ov === o && !o.classList.contains('vu')) fermer(); }, 30000);
  } catch (e) { console.warn('immersion', e); fermer(); }
}
const attente = b => { const x = E.doc && E.doc.querySelector('.tfi-inv.or'); if (x) { x.textContent = b ? 'Ton entraînement se prépare…' : 'Entrer dans l’entraînement immersif'; x.disabled = b; } };
const vuS = (k, v) => { try { if (v === undefined) return sessionStorage.getItem('tfi_' + k); sessionStorage.setItem('tfi_' + k, v); } catch (e) { return null; } };
const aide = v => { const q = D.getElementById('tfqa-root'); if (q) q.style.display = v ? '' : 'none'; };
function fermer() { const o = E.ov, v = o && o.classList && o.classList.contains('vu'); E.ov = null; attente(false); H.classList.remove('tfi-plein', 'tfi-decor'); aide(true); if (o && o.remove) { o.classList.remove('vu'); setTimeout(() => o.remove(), 450); } if (E.amb && v) { E.amb.pause = false; E.amb.arrivee(2); } if (E.son && E.son.on && E.son.c) E.son.musique('calme', .2, 1.5); }

/* ---------- la vie de la page ---------- */
async function monde(t) { try { await monde1(t); } catch (e) { console.warn('immersion', e); E.sansFond = 1; H.classList.add('tfi-sobre'); } }
async function monde1(t) {
  if (!webgl || E.sansFond) { H.classList.add('tfi-sobre'); return; } const lieu = (t.sem * 3 + 'oedlrgcpxmf'.indexOf(t.fam) + (t.sem ? 0 : t.n)) % 4;
  if (!E.amb) { const { Ambiance } = await imp('ambiance'); if (E.amb || simple() || !lecon()) return; fond.remove(); fond = el('canvas', { id: 'tfi-fond', 'aria-hidden': 'true' }); const toile = fond; toile.addEventListener('webglcontextlost', () => { if (fond !== toile || !E.amb) return; const a = E.amb; E.amb = null; a.fini = true; toile.remove(); E.pertes = (E.pertes || 0) + 1; if (E.pertes > 2) { E.sansFond = 1; H.classList.add('tfi-sobre'); } else setTimeout(() => { if (H.classList.contains('tfi')) monde(TABLE[E.id]); }, 1200); }); D.body.prepend(fond); try { E.amb = new Ambiance(fond, { sem: t.sem, lieu, fam: t.fam, n: t.n, acquis: acquis(), cadran, doux, porte: () => fx('tic', .5, Math.random()), image: suivre, tropLent: () => { E.sansFond = 1; const a = E.amb; E.amb = null; a.fermer(); fond.remove(); H.classList.add('tfi-sobre'); } }); } catch (e) { E.sansFond = 1; H.classList.add('tfi-sobre'); return; } } else E.amb.poser({ sem: t.sem, lieu, fam: t.fam, n: t.n, acquis: acquis() }); E.ak = acquis().join(); E.amb.M.coupe();
  if (E.ov && H.classList.contains('tfi-plein') && !H.classList.contains('tfi-decor')) E.amb.pause = true; else if (!doux) E.amb.arrivee(); else E.amb.M.f.noir.value = 0;
}
function quitterVue() { H.classList.remove('tfi', 'tfi-som', 'tfi-arret', 'tfi-recit', 'tfi-decor'); if (E.doc) try { delete E.doc.documentElement.dataset.tfiMontre; } catch (e) { } if (E.pause) E.pause(); if (E.amb) { const a = E.amb; E.amb = null; a.fermer(); } fond.remove(); if (E.son && E.son.c) E.son.musique(null, 0, .5); if (E.doc) { try { const d = E.doc; d.getElementById('tfi-dedans')?.remove(); d.querySelectorAll('.tfi-inv').forEach(x => x.remove()); d.querySelectorAll('[data-tfi-nu],[data-tfi-bloc],[data-tfi-plaque],[data-tfi-air]').forEach(x => ['nu', 'bloc', 'plaque', 'air'].forEach(k => x.removeAttribute('data-tfi-' + k))); const a = d.querySelector('#app'); if (a) a.style.paddingTop = ''; } catch (e) { } } E.doc = E.ld = null; }
function tour() {
  try {
    if (!pretCss) return; const id = lecon(), t = id ? TABLE[id] || { sem: 0, fam: 'x', n: id % 7 } : null; if (id) TABLE[id] = t; rappel.classList.toggle('vu', !!t && simple()); if (!t || simple()) { if (H.classList.contains('tfi')) quitterVue(); E.id = simple() ? id : 0; return; }
    if (id !== E.id) { E.id = id; E.t0 = performance.now(); E.vieux = E.doc || E.vieux; E.doc = E.ld = null; E.hd = 0; D.querySelectorAll('iframe[data-tfi-pret]').forEach(x => x.removeAttribute('data-tfi-pret')); if (E.pause) E.pause(); if (E.ov && E.ov.remove) fermer(); H.classList.add('tfi'); H.dataset.tfiFam = t.fam; barre.classList.remove('loin'); bs('sec').hidden = !t.sem; monde(t); }
    const f = cadre(), d = f && f.contentDocument; if (d && d !== E.doc && (d !== E.vieux || performance.now() - E.t0 > 5000) && d.readyState !== 'loading' && d.querySelector('#app') && d.body.scrollHeight > 200) { E.ld = f; habiller(d); if (t.fam === 'e') entrer(id); setTimeout(portes, 700); }
    if (f && !E.doc && performance.now() - E.t0 > 6000) f.dataset.tfiPret = '';
    if (E.doc && E.doc === d) { const h = d.body.scrollHeight; if (Math.abs(h - (E.hd || 0)) > 40 || (E.nt = (E.nt || 0) + 1) % 8 === 0) { E.hd = h; nettoyer(); poser3(); } portes(); suivre(); } montrer();
    barre.querySelector('b').textContent = nomDe(id); bs('av').disabled = !natif('previous-lecture') || natif('previous-lecture').disabled; bs('ap').disabled = !natif('next-lecture') || natif('next-lecture').disabled;
    const plein = D.querySelector('#tfv-voyage,iframe[data-tf-plein]') || D.fullscreenElement || [...D.body.children, ...H.children].some(x => x !== fond && x !== ombre && x !== D.body && x !== D.head && !(x.id || '').startsWith('tfi-') && x.offsetWidth >= innerWidth * .96 && x.offsetHeight >= innerHeight * .96 && getComputedStyle(x).position === 'fixed' && getComputedStyle(x).pointerEvents !== 'none' && getComputedStyle(x).visibility === 'visible'); if (E.amb && !H.classList.contains('tfi-plein')) E.amb.pause = !!plein; H.classList.toggle('tfi-cache', !!plein); if (!!plein !== !!E.pl) { E.pl = !!plein; if (E.son && E.son.c && E.son.on && !E.ov) E.son.musique(plein || muet() ? null : 'calme', .20, 1); }
  } catch (e) { console.warn('immersion', e); }
}
W.addEventListener('scroll', suivre, { passive: true }); E.suivre = suivre; E.tour = tour;
W.addEventListener('resize', () => { E.hd = 0; mesurer(); if (E.amb) E.amb.M.tailler(); });
W.addEventListener('pointermove', e => { if (E.amb) E.amb.M.ptr = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; }, { passive: true });
css.onload = () => { pretCss = true; tour(); H.classList.remove('tfi-attente'); }; css.onerror = () => H.classList.remove('tfi-attente'); setInterval(tour, 450); setInterval(() => { if (H.classList.contains('tfi') && !E.doc) tour(); }, 120);
D.head.append(css);
