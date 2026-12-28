"""Détection de figures chartistes de haute qualité — critères stricts validés avec Clément.

Règles communes (toutes obligatoires) :
  1. bornes propres : >= 3 touches sur la borne qui casse, >= 2 sur l'autre, aucune clôture hors figure avant la cassure
  2. touches espacées (regroupées si trop proches)
  3. >= 2 convergences (zone de polarité, Fibonacci 50/61,8, trendline longue, EMA 200, divergence RSI)
  4. UT supérieure dans le même sens, ou figure posée sur une zone de l'UT supérieure
  5. tendance nette avant une figure de continuation (EMA 20/50/100/200 rangées, prix du bon côté de l'EMA 200)
  6. compression dans la figure (triangles, biseaux, drapeaux, fanions, rectangles)
  7. bougie de cassure franche
  8. retest qui tient (statut le mieux classé ; les figures mûres sont signalées « en attente du déclencheur »)
  9. de la place jusqu'à l'objectif (aucune zone de l'UT supérieure sur le chemin)
 10. objectif théorique >= 2 fois le stop (règle de Clément)
 11. géométrie stricte propre à chaque figure
Tracés sur les corps des bougies, pas sur les mèches.
"""
import json, os, glob, math
from collections import Counter, defaultdict
from datetime import datetime, timezone
import numpy as np

DATA = os.path.join(os.path.dirname(__file__), 'data')
HTF = {'15m': '4h', '1h': '4h', '4h': '1d', '1d': '1w'}
REJ = Counter()
SOUPLE = False
ECHECS = []
ASSOUPLI = False      # True : volume, divergence en bonus ; tendance et cassure jugées plus souplement ; retournements en formation
MODE_FIGURE = False   # True : on ne juge que la figure (pas de convergences, UT sup, ratio, retest, place)
SETUP = ('convergences', 'UT sup', 'UT supérieure', 'objectif < 2', 'déjà sous le stop', 'objectif déjà dépassé',
         'incohérents', 'pas mûre')


def echec(raison):
    """Strict : rejette. Souple (diagnostic) : note la raison et laisse continuer."""
    REJ[raison] += 1
    if MODE_FIGURE and any(x in raison for x in SETUP):
        return False
    if ASSOUPLI and any(x in raison for x in ('volume', 'divergence')):
        return False
    structure = ('2b', 'forme', 'mauvais sens', 'pas au même niveau', 'nettement', 'pas encore validée', 'trop tard',
                 'réintégration', 'incohérents', 'déjà dépassé', 'déjà sous', 'pas mûre', 'durée', 'dépasse le 1er',
                 'trop rapprochés', 'trop petite', 'pentes trop', 'échec ou', 'contre-sens', 'touche récente', 'ancienne')
    if SOUPLE and not any(x in raison for x in structure):
        ECHECS.append(raison)
        return False
    return True


# ───────────────────────── données et indicateurs ─────────────────────────
def charger(sym, ut):
    if ut == '1w':
        d = charger(sym, '1d')
        if d is None:
            return None
        return hebdo(d)
    f = os.path.join(DATA, f"{sym.replace(':', '_')}_{ut}.json")
    if not os.path.exists(f):
        return None
    j = json.load(open(f))
    b = j['bougies']
    fiable_vol = j['src'] == 'bin' or (j['src'] == 'hl' and j['cat'] == 'crypto')
    if j['src'] == 'hl' and j['cat'] != 'crypto':
        # marchés traditionnels sur Hyperliquid : on retire le week-end, comme sur un graphique classique
        keep = []
        for x in b:
            dt = datetime.fromtimestamp(x['t'] / 1000, timezone.utc)
            if ut == '1d':
                if dt.weekday() >= 5:
                    continue
            else:
                if dt.weekday() == 5 or (dt.weekday() == 6 and dt.hour < 22):
                    continue
            keep.append(x)
        b = keep
    d = {k: np.array([x[k] if x[k] is not None else np.nan for x in b], dtype=float) for k in 'tohlcv'}
    d.update(sym=sym, tk=j['tk'], nom=j['nom'], cat=j['cat'], src=j['src'], ut=ut, vol_ok=fiable_vol)
    nettoyer(d)
    return prep(d)


def nettoyer(d):
    """Règles « à l'œil » sur les données : on coupe l'historique avant un saut de niveau aberrant
    et on neutralise les bougies géantes isolées (pics de données)."""
    c = d['c']
    if len(c) < 30:
        return
    ret = np.abs(np.diff(c) / c[:-1])
    seuil = max(0.15, 25 * float(np.median(ret)))
    sauts = np.where(ret > seuil)[0]
    if len(sauts):
        k = int(sauts[-1]) + 1
        for key in 'tohlcv':
            d[key] = d[key][k:]
        d['coupe'] = k
    h, l, o, c = d['h'], d['l'], d['o'], d['c']
    rng = h - l
    med = float(np.median(rng)) or 1e-12
    nb = 0
    for i in range(1, len(c) - 1):
        if rng[i] > 6 * med and rng[i - 1] < 2.5 * med and rng[i + 1] < 2.5 * med:
            p = c[i - 1]
            o[i] = h[i] = l[i] = c[i] = p
            nb += 1
    d['anomalies'] = nb


def hebdo(d):
    t = d['t']
    wk = []
    for x in t:
        dt = datetime.fromtimestamp(x / 1000, timezone.utc)
        wk.append((dt - __import__('datetime').timedelta(days=dt.weekday())).date().toordinal())
    wk = np.array(wk)
    o, h, l, c, v, tt = [], [], [], [], [], []
    for w in np.unique(wk):
        m = wk == w
        idx = np.where(m)[0]
        tt.append(t[idx[0]]); o.append(d['o'][idx[0]]); c.append(d['c'][idx[-1]])
        h.append(d['h'][m].max()); l.append(d['l'][m].min()); v.append(np.nansum(d['v'][m]))
    w = {k: np.array(x, dtype=float) for k, x in zip('tohlcv', [tt, o, h, l, c, v])}
    w.update({k: d[k] for k in ('sym', 'tk', 'nom', 'cat', 'src', 'vol_ok')})
    w['ut'] = '1w'
    return prep(w)


def ema(x, n):
    a = 2 / (n + 1)
    out = np.empty_like(x)
    out[0] = x[0]
    for i in range(1, len(x)):
        out[i] = a * x[i] + (1 - a) * out[i - 1]
    return out


def rma(x, n):
    if len(x) < n + 1:
        return np.full_like(x, np.nanmean(x) if len(x) else 0.0)
    out = np.empty_like(x)
    out[:n] = np.nan
    out[n - 1] = np.nanmean(x[:n])
    for i in range(n, len(x)):
        out[i] = (out[i - 1] * (n - 1) + x[i]) / n
    out[:n - 1] = out[n - 1]
    return out


def prep(d):
    o, h, l, c = d['o'], d['h'], d['l'], d['c']
    d['bt'] = np.maximum(o, c)
    d['bb'] = np.minimum(o, c)
    pc = np.r_[c[0], c[:-1]]
    tr = np.maximum(h - l, np.maximum(abs(h - pc), abs(l - pc)))
    d['atr'] = rma(tr, 14)
    for n in (20, 50, 100, 200):
        d[f'e{n}'] = ema(c, n)
    ch = np.diff(c, prepend=c[0])
    up = rma(np.maximum(ch, 0), 14)
    dn = rma(np.maximum(-ch, 0), 14)
    d['rsi'] = 100 - 100 / (1 + up / np.where(dn == 0, 1e-12, dn))
    d['n'] = len(c)
    return d


# ───────────────────────── sommets et creux (sur les corps) ─────────────────────────
def extremes(arr, k, haut):
    n = len(arr)
    out = []
    for i in range(k, n - k):
        w = arr[i - k:i + k + 1]
        left = arr[i - k:i]
        if haut and arr[i] >= w.max() and arr[i] > left.max():
            out.append(i)
        if not haut and arr[i] <= w.min() and arr[i] < left.min():
            out.append(i)
    return out


def zigzag(d, k=3, seuil=1.0):
    pts = [(i, d['bt'][i], 'H') for i in extremes(d['bt'], k, True)] + \
          [(i, d['bb'][i], 'L') for i in extremes(d['bb'], k, False)]
    pts.sort()
    zz = []
    for p in pts:
        if not zz:
            zz.append(p); continue
        q = zz[-1]
        if p[2] == q[2]:
            if (p[2] == 'H' and p[1] > q[1]) or (p[2] == 'L' and p[1] < q[1]):
                zz[-1] = p
        elif abs(p[1] - q[1]) >= seuil * d['atr'][p[0]]:
            zz.append(p)
    return zz


def zones(d, zz, tol_atr=0.5, mini=2):
    """Niveaux horizontaux touchés par au moins `mini` sommets/creux (corps)."""
    if not zz:
        return []
    a = np.nanmedian(d['atr'])
    vals = sorted([(p[1], p[2], p[0]) for p in zz])
    out, cur = [], [vals[0]]
    for v in vals[1:]:
        if v[0] - cur[-1][0] <= tol_atr * a:
            cur.append(v)
        else:
            out.append(cur); cur = [v]
    out.append(cur)
    res = []
    for g in out:
        types = {x[1] for x in g}
        if len(g) >= mini:
            res.append({'niv': float(np.mean([x[0] for x in g])), 'n': len(g), 'flip': len(types) == 2,
                        'idx': [x[2] for x in g]})
    return res


# ───────────────────────── outils de lignes ─────────────────────────
class Ligne:
    def __init__(self, i0, v0, i1, v1):
        self.i0, self.v0 = i0, v0
        self.s = (v1 - v0) / (i1 - i0) if i1 != i0 else 0.0

    def __call__(self, i):
        return self.v0 + self.s * (np.asarray(i, dtype=float) - self.i0)


def touches(d, ligne, a, b, haut, tol, m=2, gap=3):
    arr = d['bt'] if haut else d['bb']
    cand = []
    for i in range(max(a, 0), min(b, d['n'] - 1) + 1):
        dist = (ligne(i) - arr[i]) if haut else (arr[i] - ligne(i))
        if dist <= tol:
            lo, hi = max(0, i - m), min(d['n'], i + m + 1)
            loc = arr[lo:hi]
            if (haut and arr[i] >= loc.max() - 1e-12) or (not haut and arr[i] <= loc.min() + 1e-12):
                cand.append((i, abs(dist)))
    # regroupe les touches trop proches (règle 2)
    out = []
    for c in cand:
        if out and c[0] - out[-1][0] < gap:
            if c[1] < out[-1][1]:
                out[-1] = c
        else:
            out.append(c)
    return out


def enveloppe_ok(d, ligne, a, b, haut, tol):
    idx = np.arange(a, b + 1)
    if haut:
        return bool(np.all(d['bt'][idx] <= ligne(idx) + tol))
    return bool(np.all(d['bb'][idx] >= ligne(idx) - tol))


def meilleure_ligne(d, piv, a, b, haut, tol_t, tol_e, gap=3, m=2):
    best = None
    for x in range(len(piv)):
        for y in range(x + 1, len(piv)):
            L = Ligne(piv[x][0], piv[x][1], piv[y][0], piv[y][1])
            if not enveloppe_ok(d, L, a, b, haut, tol_e):
                continue
            t = touches(d, L, a, b, haut, tol_t, m=m, gap=gap)
            key = (len(t), -(t[0][0] if t else b))
            if best is None or key > best[0]:
                best = (key, L, t)
    return best


def bougie_franche(d, i, niveau, haut, a):
    o, c, h, l = d['o'][i], d['c'][i], d['h'][i], d['l'][i]
    rng = max(h - l, 1e-12)
    corps = abs(c - o)
    if ASSOUPLI:
        if haut:
            return c > o and c - niveau >= 0.15 * a and corps / rng >= 0.5
        return c < o and niveau - c >= 0.15 * a and corps / rng >= 0.5
    if haut:
        return c > o and c - niveau >= 0.3 * a and corps / rng >= 0.65 and corps >= 0.7 * a
    return c < o and niveau - c >= 0.3 * a and corps / rng >= 0.65 and corps >= 0.7 * a


# ───────────────────────── contexte ─────────────────────────
def tendance(d, i):
    e20, e50, e100, e200, c = d['e20'][i], d['e50'][i], d['e100'][i], d['e200'][i], d['c'][i]
    if ASSOUPLI:
        if e20 > e50 and c > e200:
            return 1
        if e20 < e50 and c < e200:
            return -1
        return 0
    if e20 > e50 > e100 > e200 and c > e200:
        return 1
    if e20 < e50 < e100 < e200 and c < e200:
        return -1
    return 0


class Contexte:
    def __init__(self, sym, ut):
        self.h = charger(sym, HTF[ut])
        if self.h is not None and self.h['n'] >= 60:
            self.zz = zigzag(self.h, k=2, seuil=1.0)
            self.zones = zones(self.h, self.zz, 0.5, 2)
            self.a = float(np.nanmedian(self.h['atr'][-50:]))
        else:
            self.h = None

    def sens(self, t):
        if self.h is None:
            return 0
        j = int(np.searchsorted(self.h['t'], t, side='right') - 1)
        if j < 50:
            return 0
        c, e20, e50 = self.h['c'][j], self.h['e20'][j], self.h['e50'][j]
        if c > e50 and e20 > e50:
            return 1
        if c < e50 and e20 < e50:
            return -1
        return 0

    def sur_zone(self, niv):
        if self.h is None:
            return None
        for z in self.zones:
            if abs(z['niv'] - niv) <= 0.5 * self.a:
                return z
        return None

    def obstacle(self, entree, cible):
        if self.h is None:
            return None
        D = cible - entree
        lo, hi = sorted([entree + 0.25 * D, cible - 0.05 * D])
        for z in self.zones:
            if lo < z['niv'] < hi and (z['n'] >= 3 or z['flip']):
                return z
        return None


def divergence(d, a, b, haussiere, k=2, prix_egal=False):
    """Divergence RSI entre deux creux (haussière) ou deux sommets (baissière) de la plage [a, b]."""
    arr = d['bb'] if haussiere else d['bt']
    piv = [i for i in extremes(arr[a:b + 1], k, not haussiere)]
    piv = [i + a for i in piv]
    at = float(np.nanmedian(d['atr'][a:b + 1]))
    best = None
    for x in range(len(piv)):
        for y in range(x + 1, len(piv)):
            i, j = piv[x], piv[y]
            if j - i < 4:
                continue
            ri = d['rsi'][max(0, i - 1):i + 2].min() if haussiere else d['rsi'][max(0, i - 1):i + 2].max()
            rj = d['rsi'][max(0, j - 1):j + 2].min() if haussiere else d['rsi'][max(0, j - 1):j + 2].max()
            if haussiere:
                prix = arr[j] <= arr[i] + (0.5 * at if prix_egal else 0.0)
                ok = prix and rj >= ri + 3
            else:
                prix = arr[j] >= arr[i] - (0.5 * at if prix_egal else 0.0)
                ok = prix and rj <= ri - 3
            if ok and (best is None or j > best[1]):
                best = (i, j, float(ri), float(rj))
    return best


def convergences(d, ctx, zz, s, cle_i, cle_v, niv_cassure, haussier, retest_i=None):
    """Retourne la liste des convergences présentes au point clé de la figure."""
    a = float(np.nanmedian(d['atr'][max(0, s - 20):cle_i + 1]))
    out = []
    # 1) zone de polarité (même UT, avant la figure) au point clé ou au niveau de cassure
    avant = [p for p in zz if p[0] < s - 2]
    for niv, nom in ((niv_cassure, 'cassure'), (cle_v, 'cle')):
        prox = [p for p in avant if abs(p[1] - niv) <= 0.4 * a]
        types = {p[2] for p in prox}
        if len(prox) >= 3 or (len(prox) >= 2 and len(types) == 2):
            out.append(('polarite', f"zone de polarité ({len(prox)} touches{', S/R inversé' if len(types) == 2 else ''})", niv))
            break
    z = ctx.sur_zone(niv_cassure) or ctx.sur_zone(cle_v)
    if z:
        out.append(('zone_ut_sup', f"zone de l'UT supérieure ({z['n']} touches)", z['niv']))
    # 2) Fibonacci 50 / 61,8 de l'impulsion précédente, au point clé
    seg = [p for p in zz if p[0] < s]
    if haussier:
        lows = [p for p in seg if p[2] == 'L' and p[0] >= s - 80]
        if lows:
            A = min(lows, key=lambda p: p[1])
            top = d['bt'][A[0]:cle_i + 1].max()
            if top - A[1] >= 3 * a and cle_v < top:
                for f in (0.5, 0.618):
                    lv = top - f * (top - A[1])
                    if abs(cle_v - lv) <= 0.3 * a:
                        out.append(('fibo', f"Fibonacci {'50' if f == 0.5 else '61,8'} %", lv)); break
    else:
        highs = [p for p in seg if p[2] == 'H' and p[0] >= s - 80]
        if highs:
            A = max(highs, key=lambda p: p[1])
            bot = d['bb'][A[0]:cle_i + 1].min()
            if A[1] - bot >= 3 * a and cle_v > bot:
                for f in (0.5, 0.618):
                    lv = bot + f * (A[1] - bot)
                    if abs(cle_v - lv) <= 0.3 * a:
                        out.append(('fibo', f"Fibonacci {'50' if f == 0.5 else '61,8'} %", lv)); break
    # 3) trendline longue (qui part de loin, >= 3 touches dont le point clé)
    typ = 'L' if haussier else 'H'
    anc = [p for p in zz if p[2] == typ and p[0] < s]
    tl = None
    for x in range(len(anc)):
        for y in range(x + 1, len(anc)):
            if cle_i - anc[x][0] < 60:
                continue
            Lg = Ligne(anc[x][0], anc[x][1], anc[y][0], anc[y][1])
            if abs(Lg(cle_i) - cle_v) > 0.3 * a:
                continue
            if haussier and Lg.s <= 0 or (not haussier and Lg.s >= 0):
                continue
            if not enveloppe_ok(d, Lg, anc[x][0], cle_i, not haussier, 0.2 * a):
                continue
            prox = [p for p in zz if p[2] == typ and anc[x][0] <= p[0] <= cle_i and abs(Lg(p[0]) - p[1]) <= 0.3 * a]
            nt = len(prox) + (0 if any(abs(p[0] - cle_i) <= 2 for p in prox) else 1)
            if nt >= 3 and (tl is None or nt > tl[0]):
                tl = (nt, Lg, anc[x][0])
    if tl:
        out.append(('trendline', f"trendline longue ({tl[0]} touches)", (tl[2], float(tl[1](tl[2])), float(tl[1].s))))
    # 4) EMA 200
    pts = [cle_i] + ([retest_i] if retest_i is not None else [])
    for i in pts:
        e = d['e200'][i]
        ext = d['l'][i] if haussier else d['h'][i]
        body = d['bb'][i] if haussier else d['bt'][i]
        if abs(body - e) <= 0.3 * a or (min(ext, body) - 0.0 <= e <= max(ext, body)):
            out.append(('ema200', 'EMA 200', float(e))); break
    # dédoublonnage par clé
    vus, res = set(), []
    for c in out:
        if c[0] not in vus:
            vus.add(c[0]); res.append(c)
    return res


# ───────────────────────── statut après cassure ─────────────────────────
def apres_cassure(d, bk, ligne, haussier, a, cible_dist):
    """Analyse ce qui se passe après la cassure : retest, échec, trop tard."""
    n = d['n']
    niv_bk = float(ligne(bk))
    exc = 0.0
    retest = None
    rejet = None
    for i in range(bk + 1, n):
        L = float(ligne(i))
        if haussier:
            if d['c'][i] < L - 0.15 * a:
                return {'echec': True}
            if retest is None:
                exc = max(exc, d['h'][i] - niv_bk)
                if d['l'][i] <= L + 0.4 * a:
                    retest = i
            if retest is not None and rejet is None and i <= retest + 2 and d['c'][i] > d['o'][i] and d['c'][i] > L:
                rejet = i
        else:
            if d['c'][i] > L + 0.15 * a:
                return {'echec': True}
            if retest is None:
                exc = max(exc, niv_bk - d['l'][i])
                if d['h'][i] >= L - 0.4 * a:
                    retest = i
            if retest is not None and rejet is None and i <= retest + 2 and d['c'][i] < d['o'][i] and d['c'][i] < L:
                rejet = i
    if exc > 0.5 * cible_dist and not MODE_FIGURE:
        return {'trop_tard': True}
    # objectif déjà atteint ?
    if haussier and d['h'][bk:].max() >= niv_bk + cible_dist:
        return {'trop_tard': True}
    if not haussier and d['l'][bk:].min() <= niv_bk - cible_dist:
        return {'trop_tard': True}
    if retest is not None:
        return {'statut': 'retest', 'retest': retest, 'rejet': rejet}
    return {'statut': 'cassure', 'retest': None, 'rejet': None}


# ───────────────────────── figures à deux bornes ─────────────────────────
NOMS = {
    'tri_sym': 'Triangle symétrique', 'tri_asc': 'Triangle ascendant', 'tri_desc': 'Triangle descendant',
    'biseau_desc': 'Biseau descendant', 'biseau_asc': 'Biseau ascendant', 'rectangle': 'Rectangle',
    'drapeau': 'Drapeau', 'fanion': 'Fanion',
    'double_sommet': 'Double sommet', 'double_creux': 'Double creux', 'triple_sommet': 'Triple sommet',
    'triple_creux': 'Triple creux', 'ete': 'Épaule-tête-épaule', 'ete_inv': 'Épaule-tête-épaule inversée',
    'tasse': 'Tasse avec anse', 'tasse_inv': 'Tasse avec anse inversée',
}


def deux_bornes(d, ctx, zz):
    n = d['n']
    res = []
    if len(zz) < 5:
        return res
    vus = set()
    for m in range(max(4, len(zz) - 4), len(zz)):
        for j in range(max(0, m - 10), m - 2):
            fen = zz[j:m + 1]
            H = [p for p in fen if p[2] == 'H']
            L = [p for p in fen if p[2] == 'L']
            if len(H) < 2 or len(L) < 2:
                continue
            s = fen[0][0]
            fin = fen[-1][0]
            a = float(np.nanmedian(d['atr'][s:fin + 1]))
            tt, te = 0.35 * a, 0.2 * a  # tolérance des touches assouplie (0,25 → 0,35 ATR), choix de Clément le 17/12/2026
            bu = meilleure_ligne(d, [(p[0], p[1]) for p in H], s, fin, True, tt, te)
            bl = meilleure_ligne(d, [(p[0], p[1]) for p in L], s, fin, False, tt, te)
            if not bu or not bl:
                if echec('2b: pas de bornes enveloppes'):
                    continue
            U, tu = bu[1], bu[2]
            D_, tl = bl[1], bl[2]
            # cherche la cassure après le dernier pivot
            bk, sens_bk = None, 0
            for i in range(fin + 1, n):
                if d['bt'][i] > U(i) + te or d['c'][i] > U(i) + te:
                    bk, sens_bk = i, 1; break
                if d['bb'][i] < D_(i) - te or d['c'][i] < D_(i) - te:
                    bk, sens_bk = i, -1; break
            fin_fig = (bk - 1) if bk else n - 1
            tu = touches(d, U, s, fin_fig, True, tt)
            tl = touches(d, D_, s, fin_fig, False, tt)
            if not enveloppe_ok(d, U, s, fin_fig, True, te) or not enveloppe_ok(d, D_, s, fin_fig, False, te):
                if echec('2b: clôture hors figure'):
                    continue
            x0 = min(tu[0][0], tl[0][0]) if tu and tl else s
            Lg = fin_fig - x0
            if Lg < 15 or Lg > 120:
                if echec('2b: durée hors 15-120'):
                    continue
            du, dl = U.s * Lg / a, D_.s * Lg / a
            larg0 = float(U(x0) - D_(x0))
            larg1 = float(U(fin_fig) - D_(fin_fig))
            if larg0 < 2 * a:
                if echec('2b: trop petite (<2 ATR)'):
                    continue
            plat = 0.5
            typ = None
            if abs(du) <= plat and abs(dl) <= plat:
                typ = 'rectangle'
            elif abs(du) <= plat and dl > plat:
                typ = 'tri_asc'
            elif abs(dl) <= plat and du < -plat:
                typ = 'tri_desc'
            elif du < -plat and dl > plat:
                r = abs(du) / abs(dl)
                if 0.5 <= r <= 2:
                    typ = 'tri_sym'
                else:
                    if echec('tri_sym: pentes trop inégales'):
                        continue
            elif du > plat and dl > plat and dl > du and larg1 <= 0.6 * larg0:
                typ = 'biseau_asc'
            elif du < -plat and dl < -plat and du < dl and larg1 <= 0.6 * larg0:
                typ = 'biseau_desc'
            if typ is None:
                if echec('2b: forme non reconnue (canal, élargissement)'):
                    continue
            cle = (typ, x0 // 3, fin_fig // 3)
            if cle in vus:
                continue
            vus.add(cle)
            res.append(evaluer_2b(d, ctx, zz, typ, U, D_, tu, tl, x0, fin_fig, bk, sens_bk, a))
    return [r for r in res if r]


def evaluer_2b(d, ctx, zz, typ, U, D_, tu, tl, x0, fin_fig, bk, sens_bk, a):
    ECHECS.clear()
    n = d['n']
    tag = f"{typ}"
    tr = tendance(d, x0)
    # sens attendu
    if typ in ('tri_sym', 'rectangle'):
        if tr == 0:
            if echec(f'{tag}: pas de tendance nette avant (EMA)'):
                return None
        sens = tr or sens_bk or (1 if d['c'][-1] > d['e200'][-1] else -1)
    elif typ == 'tri_asc':
        sens = 1
    elif typ == 'tri_desc':
        sens = -1
    elif typ == 'biseau_desc':
        sens = 1
    else:
        sens = -1
    if typ in ('tri_asc', 'tri_desc') and tr != sens:
        if echec(f'{tag}: pas dans une tendance du même sens'):
            return None
    if bk is not None and sens_bk != sens:
        if echec(f'{tag}: cassée dans le mauvais sens'):
            return None
    cote_casse, autre = (tu, tl) if sens == 1 else (tl, tu)
    if len(cote_casse) < 3 or len(autre) < 2:
        if echec(f'{tag}: pas assez de touches (3 + 2)'):
            return None
    if typ.startswith('biseau') and len(tu) + len(tl) < 5:
        if echec(f'{tag}: moins de 5 touches'):
            return None
    if typ.startswith('tri') and len(tu) + len(tl) < 5:
        if echec(f'{tag}: moins de 5 touches'):
            return None
    # touches bien réparties sur chaque borne : pas de grand trou, et chaque borne encore touchée dans le dernier tiers
    Lfig = max(1, fin_fig - x0)
    for tt_ in (tu, tl):
        ii = [t[0] for t in tt_]
        trous = [b - a for a, b in zip(ii, ii[1:])]
        if (trous and max(trous) > 0.5 * Lfig) or (ii and ii[-1] < x0 + 0.6 * Lfig):
            if echec(f'{tag}: touches mal réparties (grand trou ou borne abandonnée)'):
                return None
            break
    for tt_ in (tu, tl):
        ii = [t[0] for t in tt_]
        if ii and (ii[-1] - ii[0]) < 0.4 * Lfig:
            if echec(f'{tag}: touches trop groupées sur une borne'):
                return None
            break
    # alternance des touches (triangle symétrique, rectangle)
    seq = sorted([(t[0], 'H') for t in tu] + [(t[0], 'L') for t in tl])
    alt = sum(1 for x, y in zip(seq, seq[1:]) if x[1] != y[1])
    if typ in ('tri_sym', 'rectangle') and alt < 3:
        if echec(f'{tag}: touches qui n alternent pas'):
            return None
    # compression (règle 6)
    tiers = max(3, (fin_fig - x0) // 3)
    r1 = np.mean(d['h'][x0:x0 + tiers] - d['l'][x0:x0 + tiers])
    r3 = np.mean(d['h'][fin_fig - tiers + 1:fin_fig + 1] - d['l'][fin_fig - tiers + 1:fin_fig + 1])
    compr = r3 / r1
    if compr > 0.85:
        if echec(f'{tag}: pas de compression'):
            return None
    # position de la cassure vers la pointe
    apex = None
    pos = None
    if typ not in ('rectangle',):
        if U.s != D_.s:
            apex = (D_.v0 - U.v0 + U.s * U.i0 - D_.s * D_.i0) / (U.s - D_.s)
            ref = bk if bk is not None else n - 1
            pos = (ref - x0) / (apex - x0) if apex > x0 else None
        if typ.startswith('biseau') and pos is not None and bk is None and pos > 0.9:
            if echec(f'{tag}: trop près de la pointe sans casser'):
                return None
        if typ.startswith('tri'):
            if pos is None:
                return None
            lim = (0.64, 0.77) if bk is not None else ((0.5, 0.75) if MODE_FIGURE else (0.6, 0.75))  # 2/3 - 3/4 vers la pointe
            if not (lim[0] <= pos <= lim[1]):
                if echec(f'{tag}: cassure hors 2/3-3/4 du chemin'):
                    return None
    # volume (là où il est fiable)
    vol_ok = None
    if d['vol_ok'] and not np.all(np.isnan(d['v'][x0:fin_fig + 1])):
        v = d['v']
        mid = (x0 + fin_fig) // 2
        baisse = np.nanmean(v[mid:fin_fig + 1]) < np.nanmean(v[x0:mid])
        pic = True
        if bk is not None:
            pic = v[bk] >= 1.3 * np.nanmean(v[x0:fin_fig + 1])
        vol_ok = baisse and pic
        if not vol_ok:
            if echec(f'{tag}: volume (pas de baisse ou pas de pic à la cassure)'):
                return None
    borne = U if sens == 1 else D_
    stop_borne = D_ if sens == 1 else U
    # objectif propre à chaque figure
    if typ in ('tri_sym', 'tri_asc', 'tri_desc'):
        haut_fig = float(U(x0) - D_(x0))
    elif typ == 'rectangle':
        haut_fig = float(np.mean([U(x0), U(fin_fig)]) - np.mean([D_(x0), D_(fin_fig)]))
    elif typ == 'biseau_desc':
        haut_fig = None
    else:
        haut_fig = None
    # statut
    if bk is not None:
        if not bougie_franche(d, bk, float(borne(bk)), sens == 1, a):
            if echec(f'{tag}: cassure pas franche'):
                return None
        if n - 1 - bk > 20:
            if echec(f'{tag}: cassure trop ancienne'):
                return None
        niv = float(borne(bk))
        if typ == 'biseau_desc':
            cible = float(d['bt'][x0:x0 + 6].max())
        elif typ == 'biseau_asc':
            cible = float(d['bb'][x0:x0 + 6].min())
        else:
            cible = niv + sens * haut_fig
        cd = abs(cible - niv)
        ap = apres_cassure(d, bk, borne, sens == 1, a, cd)
        if ap.get('echec'):
            if echec(f'{tag}: réintégration après cassure'):
                return None
        if ap.get('trop_tard'):
            if echec(f'{tag}: trop tard (mouvement parti / objectif atteint)'):
                return None
        statut, ri, rj = ap['statut'], ap['retest'], ap['rejet']
        entree = float(d['c'][-1])
    else:
        # figure mûre : le prix doit être près de la borne qui casse
        if abs(d['c'][-1] - float(borne(n - 1))) > 1.0 * a:
            if echec(f'{tag}: pas mûre (loin de la borne)'):
                return None
        if typ == 'rectangle' and (n - 1 - max(t[0] for t in tu + tl)) > 10:
            if echec(f'{tag}: rectangle sans touche récente'):
                return None
        statut, ri, rj = 'mure', None, None
        larg_now = float(U(n - 1) - D_(n - 1))
        if larg_now > 0:
            p_in = (d['c'][-1] - float(D_(n - 1))) / larg_now
            if (sens == 1 and p_in < 0.5) or (sens == -1 and p_in > 0.5):
                if echec(f'{tag}: prix collé à la mauvaise borne'):
                    return None
        niv = float(borne(n - 1))
        entree = niv + sens * 0.3 * a
        if typ == 'biseau_desc':
            cible = float(d['bt'][x0:x0 + 6].max())
        elif typ == 'biseau_asc':
            cible = float(d['bb'][x0:x0 + 6].min())
        else:
            cible = niv + sens * haut_fig
    if (cible - entree) * sens <= 0:
        if echec(f'{tag}: objectif déjà dépassé'):
            return None
    # stop : derrière le dernier sommet/creux de la figure
    der = (tl if sens == 1 else tu)[-1][0]
    lo, hi = max(x0, der - 2), min(fin_fig, der + 2)
    stop = float(d['l'][lo:hi + 1].min() - 0.1 * a) if sens == 1 else float(d['h'][lo:hi + 1].max() + 0.1 * a)
    if (entree - stop) * sens <= 0:
        if echec(f'{tag}: prix déjà sous le stop'):
            return None
    rr = abs(cible - entree) / abs(entree - stop)
    if rr < 2:
        if echec(f'{tag}: objectif < 2 fois le stop'):
            return None
    # divergence (obligatoire pour les biseaux)
    div = divergence(d, x0, fin_fig, sens == 1)
    if typ.startswith('biseau') and not div:
        if echec(f'{tag}: pas de divergence RSI'):
            return None
    # convergences au point clé (dernier creux pour une figure haussière, dernier sommet sinon)
    cle_i = der
    cle_v = float(d['bb'][der] if sens == 1 else d['bt'][der])
    conv = convergences(d, ctx, zz, x0, cle_i, cle_v, niv, sens == 1, ri)
    if div:
        conv.append(('divergence', 'divergence RSI', div))
    if len(conv) < 2:
        if echec(f'{tag}: moins de 2 convergences'):
            return None
    # UT supérieure
    hs = ctx.sens(d['t'][-1])
    zone_sup = ctx.sur_zone(cle_v)
    if hs != sens and not zone_sup:
        if echec(f'{tag}: UT supérieure pas d accord'):
            return None
    obst = ctx.obstacle(entree, cible)
    if obst:
        if echec(f'{tag}: zone de l UT sup sur le chemin'):
            return None
    # note
    tmin = 5
    ntt = len(tu) + len(tl)
    precision = np.mean([t[1] for t in tu + tl]) / (0.25 * a)
    p_bornes = min(25, 15 + 2.5 * (ntt - tmin) - 3 * precision + 3)
    p_conv = {0: 0, 1: 8, 2: 16, 3: 21}.get(len(conv), 25)
    p_ctx = (10 if hs == sens else 6) + (5 if tendance(d, x0) == sens else 2) + 5
    p_forme = 0
    if pos is not None:
        p_forme += 5 if 2 / 3 - 0.02 <= pos <= 0.75 + 0.02 else 3
    else:
        p_forme += 4
    p_forme += 5 if compr <= 0.7 else 3
    p_forme += 5 if alt >= 4 or typ.startswith('biseau') else 3
    p_mom = {'retest': 15 if rj else 13, 'cassure': 10, 'mure': 6}[statut]
    if rr >= 3:
        p_mom = min(15, p_mom + 1)
    note = round(p_bornes + p_conv + p_ctx + p_forme + p_mom)
    return {
        'type': typ, 'nom_fig': NOMS[typ], 'sens': sens, 'statut': statut, 'retest_i': ri, 'rejet_i': rj,
        'x0': int(x0), 'fin': int(fin_fig), 'bk': bk, 'apex': apex, 'pos': pos,
        'lignes': {'haut': (U.i0, U.v0, U.s), 'bas': (D_.i0, D_.v0, D_.s)},
        'touches_haut': [t[0] for t in tu], 'touches_bas': [t[0] for t in tl],
        'niv_cassure': niv, 'entree': entree, 'stop': stop, 'cible': float(cible), 'rr': rr,
        'conv': conv, 'ut_sup': hs, 'compr': float(compr), 'vol_ok': vol_ok,
        'note': note, 'echecs': list(ECHECS), 'detail': {'bornes': p_bornes, 'conv': p_conv, 'ctx': p_ctx, 'forme': p_forme, 'moment': p_mom},
        'atr': a,
    }


# ───────────────────────── drapeaux et fanions ─────────────────────────
def drapeaux(d, ctx, zz):
    n = d['n']
    res = []
    for k in range(max(1, len(zz) - 5), len(zz)):
        A, B = zz[k - 1], zz[k]
        a = float(d['atr'][B[0]])
        mat = B[1] - A[1]
        sens = 1 if mat > 0 else -1
        nb = B[0] - A[0]
        if abs(mat) < 3 * a or nb > 10 or nb < 2:
            continue
        # zone du drapeau : de B jusqu'à la cassure ou maintenant
        s = B[0]
        ext = d['bt'] if sens == 1 else d['bb']
        # retracement max 50 % du mât, en cherchant la cassure dans le sens du mât
        bk = None
        # bornes sur les sommets/creux mineurs après B
        Hs = [(i, d['bt'][i]) for i in [s] + [x for x in extremes(d['bt'], 1, True) if s < x < n]]
        Ls = [(i, d['bb'][i]) for i in [x for x in extremes(d['bb'], 1, False) if s < x < n]]
        if sens == -1:
            Ls = [(s, d['bb'][s])] + Ls
            Hs = Hs[1:]
        # on limite la longueur à 25 bougies
        Hs = [p for p in Hs if p[0] <= s + 25]
        Ls = [p for p in Ls if p[0] <= s + 25]
        if len(Hs) < 2 or len(Ls) < 2:
            continue
        for fin_i in range(s + 5, min(n, s + 21)):
            hh = [p for p in Hs if p[0] <= fin_i]
            ll = [p for p in Ls if p[0] <= fin_i]
            if len(hh) < 2 or len(ll) < 2:
                continue
            tt, te = 0.25 * a, 0.2 * a
            bu = meilleure_ligne(d, hh, s, fin_i, True, tt, te, gap=2, m=1)
            bl = meilleure_ligne(d, ll, s, fin_i, False, tt, te, gap=2, m=1)
            if not bu or not bl:
                continue
            U, D_ = bu[1], bl[1]
            # cassure juste après fin_i ?
            j = fin_i + 1
            if j >= n:
                bk = None
            else:
                br = U if sens == 1 else D_
                if sens == 1 and d['c'][j] > U(j) + te:
                    bk = j
                elif sens == -1 and d['c'][j] < D_(j) - te:
                    bk = j
                else:
                    continue
            res.append((A, B, U, D_, s, fin_i, bk, sens, a, mat))
            break
    out = []
    for (A, B, U, D_, s, fin_i, bk, sens, a, mat) in res:
        r = evaluer_drapeau(d, ctx, zz, A, B, U, D_, s, fin_i, bk, sens, a, mat)
        if r:
            out.append(r)
    return out


def evaluer_drapeau(d, ctx, zz, A, B, U, D_, s, fin_i, bk, sens, a, mat):
    ECHECS.clear()
    n = d['n']
    Lg = fin_i - s
    du, dl = U.s * Lg / a, D_.s * Lg / a
    larg0, larg1 = float(U(s) - D_(s)), float(U(fin_i) - D_(fin_i))
    paral = abs(du - dl) <= 0.6
    conv = (du < 0 < dl) or (larg1 <= 0.6 * larg0)
    contre = (du < -0.2 and dl < -0.2) if sens == 1 else (du > 0.2 and dl > 0.2)
    if paral and contre:
        typ = 'drapeau'
    elif conv and not paral:
        typ = 'fanion'
    else:
        if echec('drapeau: canal pas à contre-sens du mât'):
            return None
    tag = typ
    retr = (B[1] - d['bb'][s:fin_i + 1].min()) / abs(mat) if sens == 1 else (d['bt'][s:fin_i + 1].max() - B[1]) / abs(mat)
    if retr > 0.5:
        if echec(f'{tag}: reprend plus de 50 % du mât'):
            return None
    tu = touches(d, U, s, fin_i, True, 0.25 * a, m=1, gap=2)
    tl = touches(d, D_, s, fin_i, False, 0.25 * a, m=1, gap=2)
    for tt_ in (tu, tl):
        ii = [t[0] for t in tt_]
        if ii and (ii[-1] - ii[0]) < 0.4 * Lg:
            if echec(f'{tag}: touches trop groupées sur une borne'):
                return None
            break
    cc, au = (tu, tl) if sens == 1 else (tl, tu)
    if len(cc) < 3 or len(au) < 2:
        if echec(f'{tag}: pas assez de touches (3 + 2)'):
            return None
    if tendance(d, s) != sens:
        if echec(f'{tag}: pas de tendance nette avant (EMA)'):
            return None
    tiers = max(2, Lg // 3)
    compr = np.mean(d['h'][fin_i - tiers + 1:fin_i + 1] - d['l'][fin_i - tiers + 1:fin_i + 1]) / np.mean(d['h'][s:s + tiers] - d['l'][s:s + tiers])
    if compr > 0.85:
        if echec(f'{tag}: pas de compression'):
            return None
    if d['vol_ok']:
        v = d['v']
        vm = np.nanmean(v[A[0]:B[0] + 1])
        vf = np.nanmean(v[s + 1:fin_i + 1])
        ok = vf < vm and (bk is None or v[bk] >= 1.3 * vf)
        if not ok:
            if echec(f'{tag}: volume'):
                return None
    borne = U if sens == 1 else D_
    if bk is not None:
        if not bougie_franche(d, bk, float(borne(bk)), sens == 1, a):
            if echec(f'{tag}: cassure pas franche'):
                return None
        niv = float(borne(bk))
        cible = niv + mat
        ap = apres_cassure(d, bk, borne, sens == 1, a, abs(mat))
        if ap.get('echec') or ap.get('trop_tard'):
            if echec(f'{tag}: échec ou trop tard'):
                return None
        statut, ri, rj = ap['statut'], ap['retest'], ap['rejet']
        entree = float(d['c'][-1])
    else:
        if fin_i != n - 1 or abs(d['c'][-1] - float(borne(n - 1))) > a:
            return None
        statut, ri, rj = 'mure', None, None
        niv = float(borne(n - 1))
        cible = niv + mat
        entree = niv + sens * 0.3 * a
    stop = float(d['l'][s:fin_i + 1].min() - 0.1 * a) if sens == 1 else float(d['h'][s:fin_i + 1].max() + 0.1 * a)
    rr = abs(cible - entree) / abs(entree - stop) if (entree - stop) * sens > 0 else 0
    if rr < 2:
        if echec(f'{tag}: objectif < 2 fois le stop'):
            return None
    cle_i = int(s + np.argmin(d['bb'][s:fin_i + 1])) if sens == 1 else int(s + np.argmax(d['bt'][s:fin_i + 1]))
    cle_v = float(d['bb'][cle_i] if sens == 1 else d['bt'][cle_i])
    cv = convergences(d, ctx, zz, A[0], cle_i, cle_v, niv, sens == 1, ri)
    if len(cv) < 2:
        if echec(f'{tag}: moins de 2 convergences'):
            return None
    hs = ctx.sens(d['t'][-1])
    if hs != sens and not ctx.sur_zone(cle_v):
        if echec(f'{tag}: UT supérieure pas d accord'):
            return None
    if ctx.obstacle(entree, cible):
        if echec(f'{tag}: zone de l UT sup sur le chemin'):
            return None
    p_b = min(25, 17 + 2.5 * (len(tu) + len(tl) - 5))
    p_c = {0: 0, 1: 8, 2: 16, 3: 21}.get(len(cv), 25)
    p_x = (10 if hs == sens else 6) + 5 + 5
    p_f = (5 if retr <= 0.4 else 3) + (5 if compr <= 0.7 else 3) + 5
    p_m = {'retest': 15 if rj else 13, 'cassure': 10, 'mure': 6}[statut]
    return {
        'type': typ, 'nom_fig': NOMS[typ], 'sens': sens, 'statut': statut, 'retest_i': ri, 'rejet_i': rj,
        'x0': int(A[0]), 'fin': int(fin_i), 'bk': bk, 'mat': (int(A[0]), float(A[1]), int(B[0]), float(B[1])),
        'lignes': {'haut': (U.i0, U.v0, U.s), 'bas': (D_.i0, D_.v0, D_.s)}, 'debut_drapeau': int(s),
        'touches_haut': [t[0] for t in tu], 'touches_bas': [t[0] for t in tl],
        'niv_cassure': niv, 'entree': entree, 'stop': stop, 'cible': float(cible), 'rr': rr,
        'conv': cv, 'ut_sup': hs, 'compr': float(compr), 'note': round(p_b + p_c + p_x + p_f + p_m), 'echecs': list(ECHECS),
        'detail': {'bornes': p_b, 'conv': p_c, 'ctx': p_x, 'forme': p_f, 'moment': p_m}, 'atr': a,
    }


# ───────────────────────── figures de retournement ─────────────────────────
def retournements(d, ctx, zz):
    out = []
    n = d['n']
    for e in range(max(2, len(zz) - 6), len(zz)):
        # double sommet / double creux : X1, Y, X2
        X1, Y, X2 = zz[e - 2], zz[e - 1], zz[e]
        if X1[2] == X2[2] != Y[2]:
            r = double(d, ctx, zz, [X1, X2], [Y])
            if r:
                out.append(r)
        if e >= 4:
            P = zz[e - 4:e + 1]
            if P[0][2] == P[2][2] == P[4][2]:
                r = triple_ou_ete(d, ctx, zz, P)
                if r:
                    out.append(r)
    return out


def contexte_retournement(d, i, haut):
    """Tendance avant un sommet (haussière) ou un creux (baissier), et extrême des 50 dernières bougies."""
    lo = max(0, i - 50)
    if haut:
        return d['e20'][i] > d['e50'][i] and d['c'][i] > d['e200'][i] and d['bt'][i] >= d['bt'][lo:i + 1].max() - 1e-12
    return d['e20'][i] < d['e50'][i] and d['c'][i] < d['e200'][i] and d['bb'][i] <= d['bb'][lo:i + 1].min() + 1e-12


def finir_retournement(d, ctx, zz, typ, sens, neck, x0, fin_fig, haut_fig, cle_i, cle_v, extra, a, conv_extra, p_forme):
    """Cassure de la ligne de cou, retest, stop au-dessus du sommet du retest, objectif, convergences, note."""
    n = d['n']
    tag = typ
    bk = None
    for i in range(fin_fig + 1, n):
        if sens == -1 and d['c'][i] < neck(i) - 0.0:
            bk = i; break
        if sens == 1 and d['c'][i] > neck(i) + 0.0:
            bk = i; break
    if bk is None and ASSOUPLI:
        apres = d['c'][fin_fig + 1:]
        if n - 1 - fin_fig > 40 or len(apres) < 2:
            echec(f'{tag}: formation trop ancienne ou trop fraîche')
            return None
        if (sens == 1 and apres.min() < cle_v - 0.3 * a) or (sens == -1 and apres.max() > cle_v + 0.3 * a):
            echec(f'{tag}: dernier extrême dépassé depuis')
            return None
        nk = float(neck(n - 1))
        prog_now = (d['c'][-1] - cle_v) / (nk - cle_v) if nk != cle_v else 0
        ext_apres = apres.max() if sens == 1 else apres.min()
        prog_max = (ext_apres - cle_v) / (nk - cle_v) if nk != cle_v else 0
        if prog_now < 0.2 or prog_max < 0.35:
            echec(f'{tag}: pas de vrai rebond depuis le dernier extrême')
            return None
        p_x = 10 + (5 if conv_extra else 2)
        res = {
            'type': typ, 'nom_fig': NOMS[typ], 'sens': sens, 'statut': 'formation', 'retest_i': None, 'rejet_i': None,
            'x0': int(x0), 'fin': int(fin_fig), 'bk': None, 'neck': (neck.i0, neck.v0, neck.s),
            'niv_cassure': float(neck(n - 1)), 'entree': float(d['c'][-1]), 'stop': float(cle_v),
            'cible': float(neck(n - 1)) + sens * haut_fig, 'rr': 0.0, 'conv': list(conv_extra), 'ut_sup': 0,
            'note': round(20 + 8 + p_x + p_forme + 6), 'echecs': list(ECHECS),
            'detail': {'bornes': 20, 'conv': 8, 'ctx': p_x, 'forme': p_forme, 'moment': 6}, 'atr': a,
        }
        res.update(extra)
        return res
    if bk is None:
        if echec(f'{tag}: pas encore validée (ligne de cou intacte)'):
            return None
    if n - 1 - bk > 20:
        if echec(f'{tag}: cassure trop ancienne'):
            return None
    if not bougie_franche(d, bk, float(neck(bk)), sens == 1, a):
        if echec(f'{tag}: cassure pas franche'):
            return None
    niv = float(neck(bk))
    cible = niv + sens * haut_fig
    ap = apres_cassure(d, bk, neck, sens == 1, a, haut_fig)
    if ap.get('echec'):
        if echec(f'{tag}: réintégration au-dessus/dessous de la ligne de cou'):
            return None
    if ap.get('trop_tard'):
        if echec(f'{tag}: trop tard'):
            return None
    statut, ri, rj = ap['statut'], ap['retest'], ap['rejet']
    entree = float(d['c'][-1])
    if sens == -1:
        stop = float(d['h'][bk:].max() + 0.1 * a)
    else:
        stop = float(d['l'][bk:].min() - 0.1 * a)
    if (entree - stop) * sens <= 0 or (cible - entree) * sens <= 0:
        if echec(f'{tag}: niveaux incohérents'):
            return None
    rr = abs(cible - entree) / abs(entree - stop)
    if rr < 2:
        if echec(f'{tag}: objectif < 2 fois le stop'):
            return None
    conv = convergences(d, ctx, zz, x0, cle_i, cle_v, niv, sens == 1, ri) + conv_extra
    vus, cv = set(), []
    for c in conv:
        if c[0] not in vus:
            vus.add(c[0]); cv.append(c)
    if len(cv) < 2:
        if echec(f'{tag}: moins de 2 convergences'):
            return None
    hs = ctx.sens(d['t'][-1])
    if hs != sens and not ctx.sur_zone(cle_v) and not ctx.sur_zone(niv):
        if echec(f'{tag}: UT supérieure pas d accord'):
            return None
    if ctx.obstacle(entree, cible):
        if echec(f'{tag}: zone de l UT sup sur le chemin'):
            return None
    p_b = 20
    p_c = {0: 0, 1: 8, 2: 16, 3: 21}.get(len(cv), 25)
    p_x = (10 if hs == sens else 6) + 10
    p_m = {'retest': 15 if rj else 13, 'cassure': 10}[statut]
    res = {
        'type': typ, 'nom_fig': NOMS[typ], 'sens': sens, 'statut': statut, 'retest_i': ri, 'rejet_i': rj,
        'x0': int(x0), 'fin': int(fin_fig), 'bk': bk, 'neck': (neck.i0, neck.v0, neck.s),
        'niv_cassure': niv, 'entree': entree, 'stop': stop, 'cible': float(cible), 'rr': rr,
        'conv': cv, 'ut_sup': hs, 'note': round(p_b + p_c + p_x + p_forme + p_m), 'echecs': list(ECHECS),
        'detail': {'bornes': p_b, 'conv': p_c, 'ctx': p_x, 'forme': p_forme, 'moment': p_m}, 'atr': a,
    }
    res.update(extra)
    return res


def double(d, ctx, zz, X, Y):
    ECHECS.clear()
    X1, X2 = X
    Yp = Y[0]
    haut = X1[2] == 'H'
    sens = -1 if haut else 1
    typ = 'double_sommet' if haut else 'double_creux'
    a = float(np.nanmedian(d['atr'][X1[0]:X2[0] + 1]))
    if abs(X1[1] - X2[1]) > 0.5 * a:
        if echec(f'{typ}: sommets pas au même niveau'):
            return None
    if haut and X2[1] > X1[1] + 0.15 * a or (not haut and X2[1] < X1[1] - 0.15 * a):
        if echec(f'{typ}: 2e extrême dépasse le 1er'):
            return None
    if X2[0] - X1[0] < 10:
        if echec(f'{typ}: extrêmes trop rapprochés'):
            return None
    prof = (min(X1[1], X2[1]) - Yp[1]) if haut else (Yp[1] - max(X1[1], X2[1]))
    if prof < 3 * a:
        if echec(f'{typ}: creux intermédiaire pas assez profond'):
            return None
    if not contexte_retournement(d, X1[0], haut):
        if echec(f'{typ}: pas de tendance à retourner'):
            return None
    r1 = d['rsi'][max(0, X1[0] - 1):X1[0] + 2]
    r2 = d['rsi'][max(0, X2[0] - 1):X2[0] + 2]
    if haut and not (r2.max() <= r1.max() - 3) or (not haut and not (r2.min() >= r1.min() + 3)):
        if echec(f'{typ}: pas de divergence RSI'):
            return None
    if d['vol_ok']:
        v = d['v']
        if not np.nanmean(v[X2[0] - 2:X2[0] + 3]) < np.nanmean(v[X1[0] - 2:X1[0] + 3]):
            if echec(f'{typ}: volume pas plus faible sur le 2e'):
                return None
    neck = Ligne(Yp[0], Yp[1], Yp[0] + 1, Yp[1])
    base = min(X1[1], X2[1]) if not haut else max(X1[1], X2[1])
    mil = float(np.median(d['c'][X1[0]:X2[0] + 1]))
    frac = (mil - base) / (Yp[1] - base) if Yp[1] != base else 0
    if frac < 0.35:
        if echec(f'{typ}: sommet intermédiaire isolé (pic), le reste est plat'):
            return None
    # pas de clôture au-delà de la ligne de cou entre Y et X2
    seg = d['c'][Yp[0]:X2[0] + 1]
    if (haut and seg.min() < Yp[1] - 0.15 * a) or (not haut and seg.max() > Yp[1] + 0.15 * a):
        if echec(f'{typ}: ligne de cou déjà percée'):
            return None
    haut_fig = prof
    a_div = (r2.max() <= r1.max() - 3) if haut else (r2.min() >= r1.min() + 3)
    div = (X1[0], X2[0], float(r1.max() if haut else r1.min()), float(r2.max() if haut else r2.min()))
    p_forme = (5 if abs(X1[1] - X2[1]) <= 0.25 * a else 3) + (5 if prof >= 4 * a else 3) + 5
    return finir_retournement(d, ctx, zz, typ, sens, neck, X1[0], X2[0], haut_fig, X2[0], X2[1],
                              {'extremes': [X1[0], X2[0]], 'creux': [Yp[0]]}, a,
                              [('divergence', 'divergence RSI', div)] if a_div else [], p_forme)


def triple_ou_ete(d, ctx, zz, P):
    ECHECS.clear()
    S1, T1, S2, T2, S3 = P
    haut = S1[2] == 'H'
    sens = -1 if haut else 1
    a = float(np.nanmedian(d['atr'][S1[0]:S3[0] + 1]))
    sg = 1 if haut else -1  # pour écrire les règles une seule fois (sommet = sg * valeur)
    v1, v2, v3 = sg * S1[1], sg * S2[1], sg * S3[1]
    n1, n2 = sg * T1[1], sg * T2[1]
    dur = S3[0] - S1[0]
    if dur < 15 or dur > 150:
        return None
    # ── triple sommet / creux
    if max(v1, v2, v3) - min(v1, v2, v3) <= 0.5 * a:
        typ = 'triple_sommet' if haut else 'triple_creux'
        neck_v = min(n1, n2) * sg
        prof = min(v1, v2, v3) - max(n1, n2)
        if prof < 3 * a:
            if echec(f'{typ}: creux pas assez profonds'):
                return None
        if not contexte_retournement(d, S1[0], haut):
            if echec(f'{typ}: pas de tendance à retourner'):
                return None
        r1 = d['rsi'][S1[0] - 1:S1[0] + 2]
        r3 = d['rsi'][S3[0] - 1:S3[0] + 2]
        if haut and not (r3.max() <= r1.max() - 3) or (not haut and not (r3.min() >= r1.min() + 3)):
            if echec(f'{typ}: pas de divergence RSI'):
                return None
        neck = Ligne(T1[0], neck_v, T1[0] + 1, neck_v)
        base_v = S1[1] if haut else S1[1]
        mil = float(np.median(d['c'][S1[0]:S3[0] + 1]))
        frac = (mil - base_v) / (neck_v - base_v) if neck_v != base_v else 0
        if frac < 0.3:
            if echec(f'{typ}: sommets intermédiaires isolés (pics), le reste est plat'):
                return None
        a_div = (r3.max() <= r1.max() - 3) if haut else (r3.min() >= r1.min() + 3)
        div = (S1[0], S3[0], float(r1.max() if haut else r1.min()), float(r3.max() if haut else r3.min()))
        return finir_retournement(d, ctx, zz, typ, sens, neck, S1[0], S3[0], prof, S3[0], S3[1],
                                  {'extremes': [S1[0], S2[0], S3[0]], 'creux': [T1[0], T2[0]]}, a,
                                  [('divergence', 'divergence RSI', div)] if a_div else [], 13)
    # ── épaule-tête-épaule
    typ = 'ete' if haut else 'ete_inv'
    if not (v2 >= v1 + a and v2 >= v3 + a):
        if echec(f'{typ}: tête pas nettement au-dessus des épaules'):
            return None
    neck = Ligne(T1[0], T1[1], T2[0], T2[1])
    neck_tete = sg * float(neck(S2[0]))
    h_fig = v2 - neck_tete
    if h_fig < 2 * a:
        if echec(f'{typ}: figure trop petite'):
            return None
    # épaule droite au niveau de la gauche ou un peu en dessous
    if not (v1 - 0.35 * h_fig <= v3 <= v1 + 0.25 * a):
        if echec(f'{typ}: épaules pas comparables'):
            return None
    d1, d2 = S2[0] - S1[0], S3[0] - S2[0]
    if not (0.5 <= d1 / d2 <= 2):
        if echec(f'{typ}: épaules de durées trop différentes'):
            return None
    # ligne de cou : légèrement ascendante (ETE) / légèrement descendante (ETE inversée) ; horizontale tolérée
    pente = sg * (T2[1] - T1[1])  # >0 = « bon sens » (montante pour l'ETE, descendante pour l'inversée)
    pente_ok = -0.15 * a <= pente <= 0.25 * h_fig
    if not pente_ok:
        if echec(f'{typ}: pente de la ligne de cou hors norme'):
            return None
    if not contexte_retournement(d, S1[0], haut) and not contexte_retournement(d, S2[0], haut):
        if echec(f'{typ}: pas de tendance à retourner'):
            return None
    r1 = d['rsi'][S1[0] - 1:S1[0] + 2]
    r2 = d['rsi'][S2[0] - 1:S2[0] + 2]
    if haut and not (r2.max() <= r1.max() - 2) or (not haut and not (r2.min() >= r1.min() + 2)):
        if echec(f'{typ}: pas de divergence RSI sur la tête'):
            return None
    if d['vol_ok']:
        v = d['v']
        if not np.nanmean(v[S3[0] - 2:S3[0] + 3]) < np.nanmean(v[S1[0] - 2:S1[0] + 3]):
            if echec(f'{typ}: volume pas plus faible sur l épaule droite'):
                return None
    # pas de clôture sous la ligne de cou avant la fin de l'épaule droite
    idx = np.arange(T1[0], S3[0] + 1)
    if haut and np.any(d['c'][idx] < neck(idx) - 0.15 * a) or (not haut and np.any(d['c'][idx] > neck(idx) + 0.15 * a)):
        if echec(f'{typ}: ligne de cou percée avant la fin'):
            return None
    a_div = (r2.max() <= r1.max() - 2) if haut else (r2.min() >= r1.min() + 2)
    div = (S1[0], S2[0], float(r1.max() if haut else r1.min()), float(r2.max() if haut else r2.min()))
    p_forme = (5 if pente > 0.1 * a else 3) + (5 if 0.67 <= d1 / d2 <= 1.5 else 3) + (5 if abs(v1 - v3) <= 0.5 * a else 3)
    return finir_retournement(d, ctx, zz, typ, sens, neck, S1[0], S3[0], h_fig, S3[0], S3[1],
                              {'extremes': [S1[0], S2[0], S3[0]], 'creux': [T1[0], T2[0]],
                               'pente_cou': float(pente / a)}, a,
                              [('divergence', 'divergence RSI (tête)', div)] if a_div else [], p_forme)


# ───────────────────────── tasse avec anse ─────────────────────────
def tasses(d, ctx, zz):
    out = []
    for normal in (True, False):
        best = None
        for r in tasse(d, ctx, zz, normal):
            if best is None or r['note'] > best['note']:
                best = r
        if best:
            out.append(best)
    return out


def tasse(d, ctx, zz, normal):
    """Tasse avec anse (haussière) ou inversée (baissière). Règles écrites une seule fois : sg retourne le graphique.
    Bords = deux sommets de corps au même niveau ; fond arrondi en U (pas en V, pas de gros rebond au milieu) ;
    tendance dans le sens de la sortie avant la tasse ; anse = petit repli dans la moitié haute (≤ ~1/3 de la profondeur)."""
    n = d['n']
    sg = 1 if normal else -1
    typ = 'tasse' if normal else 'tasse_inv'
    A = d['bt'] if normal else -d['bb']      # bords de la tasse, sommet de l'anse
    B = d['bb'] if normal else -d['bt']      # fond de la tasse, creux de l'anse
    M = sg * (d['bt'] + d['bb']) / 2
    C = sg * d['c']
    cote = 'H' if normal else 'L'
    piv = [p for p in zz if p[2] == cote]
    res = []
    for R in piv[-4:]:
        iR = R[0]
        if n - 1 - iR > 60:
            continue
        vR = A[iR]
        for L in piv:
            iL = L[0]
            dur = iR - iL
            if dur < 30 or dur > 300:
                continue
            vL = A[iL]
            a = float(np.nanmedian(d['atr'][iL:iR + 1]))
            fond_i = iL + int(np.argmin(B[iL:iR + 1]))
            fond = B[fond_i]
            prof = min(vL, vR) - fond
            if prof < 4 * a or A[iL + 1:iR].max() > max(vL, vR) + 0.15 * a:
                continue
            ECHECS.clear()
            if abs(vL - vR) > 0.12 * prof:
                if echec(f'{typ}: bords pas au même niveau'):
                    continue
            pos = (fond_i - iL) / dur
            if not 0.33 <= pos <= 0.67:
                if echec(f'{typ}: fond trop décalé, tasse déséquilibrée'):
                    continue
            y = (M[iL:iR + 1] - fond) / prof
            x = np.linspace(-1, 1, dur + 1)
            c2, c1, c0 = np.polyfit(x, y, 2)
            fit = c2 * x * x + c1 * x + c0
            r2 = 1 - float(np.sum((y - fit) ** 2)) / max(float(np.sum((y - y.mean()) ** 2)), 1e-12)
            xv = -c1 / (2 * c2) if c2 > 0 else 9.0
            if c2 <= 0 or abs(xv) > 0.5 or r2 < 0.75:
                if echec(f'{typ}: fond pas arrondi (pas une forme en U)'):
                    continue
            if np.mean(y <= 0.33) < 0.33 or np.sum(y <= 0.15) < max(3, 0.06 * dur):
                if echec(f'{typ}: fond en V, pas en U'):
                    continue
            bas_i = np.nonzero(y <= 0.33)[0]
            kl, kr = bas_i[0], dur - bas_i[-1]
            if not 0.4 <= kl / max(kr, 1) <= 2.5:
                if echec(f'{typ}: parois pas symétriques (un côté en chute, l autre en pente douce)'):
                    continue
            mil = [p for p in zz if p[2] == cote and iL + 0.15 * dur < p[0] < iR - 0.15 * dur]
            if any((A[p[0]] - fond) / prof > 0.6 for p in mil):
                if echec(f'{typ}: gros rebond au milieu, pas une tasse'):
                    continue
            w = min(iL, max(60, 2 * dur))
            if w < 30 or A[iL - w:iL].max() > vL + 0.15 * a or B[iL - w:iL].min() > vL - 0.6 * prof:
                if echec(f'{typ}: pas de tendance {"haussière" if normal else "baissière"} avant la tasse'):
                    continue
            bk = next((i for i in range(iR + 1, n) if C[i] > vR), None)
            fin_a = bk if bk is not None else n
            if fin_a - iR - 1 < 3:
                if echec(f'{typ}: pas d anse'):
                    continue
            ia = iR + 1 + int(np.argmin(B[iR + 1:fin_a]))
            pa = vR - B[ia]
            if ia - iR < 2:
                if echec(f'{typ}: anse d une seule bougie'):
                    continue
            if pa < max(1.0 * a, 0.1 * prof):
                if echec(f'{typ}: anse trop petite'):
                    continue
            if pa > 0.36 * prof:
                if echec(f'{typ}: anse trop profonde, plus d un tiers de la tasse'):
                    continue
            if fin_a - iR - 1 > 0.5 * dur:
                if echec(f'{typ}: anse trop longue'):
                    continue
            rim = float(sg * vR)
            neck = Ligne(iL, rim, iL + 1, rim)
            cle_v = float(sg * B[ia])
            etiq = [[iL, float(sg * vL), '', sg], [fond_i, float(sg * fond), 'Fond', -sg],
                    [iR, rim, '', sg], [ia, cle_v, 'Anse', -sg]]
            courbe = []
            for k in range(13):
                t = 1 - k / 12
                courbe.append([int(round(iL + (fond_i - iL) * k / 12)), float(sg * (fond + (vL - fond) * t * t))])
            for k in range(1, 13):
                t = k / 12
                courbe.append([int(round(fond_i + (iR - fond_i) * k / 12)), float(sg * (fond + (vR - fond) * t * t))])
            p_forme = (5 if r2 >= 0.88 else 3) + (5 if abs(vL - vR) <= 0.05 * prof else 3) + \
                      (5 if pa <= 0.3 * prof and fin_a - iR - 1 <= dur / 3 else 3)
            extra = {'etiquettes': etiq, 'courbe': courbe, 'cou_nom': 'Bord de la tasse', 'cle_v': cle_v,
                     'anse': float(pa / prof), 'rond': float(r2), 'extremes': [iL, iR], 'creux': [fond_i]}
            r = finir_retournement(d, ctx, zz, typ, sg, neck, iL, ia, float(prof), ia, cle_v, extra, a, [], p_forme)
            if r:
                res.append(r)
    return res


# ───────────────────────── scan ─────────────────────────
def scanner(sym, ut):
    d = charger(sym, ut)
    if d is None or d['n'] < 250:
        return [], None
    rng = d['h'] - d['l']
    if np.mean(rng <= np.median(rng) * 0.1) > 0.15 or np.median(rng) <= 0:
        REJ['données: trop de bougies plates (marché peu liquide)'] += 1
        return [], None
    ctx = Contexte(sym, ut)
    zz = zigzag(d, k=3, seuil=1.0)
    figs = deux_bornes(d, ctx, zz) + drapeaux(d, ctx, zz) + retournements(d, ctx, zz) + tasses(d, ctx, zz)
    for f in figs:
        f.update(sym=sym, tk=d['tk'], nom=d['nom'], ut=ut, cat=d['cat'])
    return figs, d


if __name__ == '__main__':
    import fetch
    tout = []
    for sym in fetch.MARCHES:
        for ut in ('1d', '4h', '1h', '15m'):
            f, _ = scanner(sym, ut)
            tout += f
    tout.sort(key=lambda f: -f['note'])
    print('\n'.join(f"{f['note']:>3} {f['ut']:>3} {f['tk']:<9} {f['nom_fig']:<28} {'↑' if f['sens'] == 1 else '↓'} {f['statut']:<8} RR {f['rr']:.1f}  conv: {', '.join(c[1] for c in f['conv'])}" for f in tout))
    print('\ncandidates :', len(tout), '| >= 85 :', sum(f['note'] >= 85 for f in tout))
    print('\nRejets :')
    for k, v in REJ.most_common(60):
        print(f'  {v:>5}  {k}')
    json.dump(tout, open(os.path.join(os.path.dirname(__file__), 'candidates.json'), 'w'), default=lambda o: o.item() if hasattr(o, 'item') else str(o), indent=1)
