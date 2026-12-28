"""Cassures de longues trendlines (H4 et D1), hors forex.

Une observation, pas un signal : aucune entrée, aucun stop, aucun objectif n'est produit ni affiché.

Règle (tout se lit sur les corps des bougies clôturées, repère retourné pour le cas baissier) :
  1. trendline d'au moins 100 bougies, qui part d'un sommet (ou creux) et passe par un second ;
  2. au moins 3 contacts, à 5 bougies d'écart au minimum ;
  3. aucun corps ne traverse la ligne avant la cassure (0,15 ATR de tolérance) ;
  4. pas de borne abandonnée : jamais plus de 60 % de la longueur sans contact, cassure comprise ;
  5. le dernier creux (ou sommet) avant la cassure a rendu au moins la moitié du mouvement précédent ;
  6. clôture franche de l'autre côté, avec du corps, sans être déjà trop loin de ce dernier creux (ou sommet).
"""
import json, os
from datetime import datetime, timezone
import numpy as np
import detect

UTS = ('1d', '4h')
LONG = (100, 450)       # longueur de la trendline, en bougies
TOL_T = 0.4             # contact : à moins de 0,4 ATR de la ligne
RECUL = 0.75            # entre deux contacts, le prix s'éloigne d'au moins 0,75 ATR de la ligne
TOL_E = 0.15            # un corps ne dépasse jamais la ligne de plus de 0,15 ATR avant la cassure
GAP = 5                 # bougies au minimum entre deux contacts
ABANDON = 0.60          # part maximale de la longueur sans contact
CLOTURE = 0.2           # la clôture dépasse la ligne d'au moins 0,2 ATR
CORPS = 0.5             # le corps fait au moins la moitié de la bougie de cassure
ETIRE = 4.0             # distance maximale entre la clôture et le dernier creux (ou sommet), en ATR
RETOUR = 0.5            # part du mouvement précédent rendue avant la cassure


def charger(sym, ut, dossier=None):
    """Bougies clôturées seulement. Marchés classiques d'Hyperliquid : sans le week-end, coupés avant un saut de plus de 30 %."""
    f = os.path.join(dossier or detect.DATA, f"{sym.replace(':', '_')}_{ut}.json")
    if not os.path.exists(f):
        return None
    j = json.load(open(f))
    b = j['bougies']
    pas = {'1d': 86400000, '4h': 14400000}[ut]
    lu = os.path.getmtime(f) * 1000
    b = [x for x in b if x['t'] + pas <= lu]
    if j['src'] == 'hl' and j['cat'] != 'crypto':
        def ouvert(t):
            dt = datetime.fromtimestamp(t / 1000, timezone.utc)
            return dt.weekday() < 5 if ut == '1d' else not (dt.weekday() == 5 or (dt.weekday() == 6 and dt.hour < 22))
        b = [x for x in b if ouvert(x['t'])]
    if len(b) < 60:
        return None
    d = {k: np.array([x[k] if x[k] is not None else np.nan for x in b], dtype=float) for k in 'tohlcv'}
    d.update(sym=sym, tk=j['tk'], nom=j['nom'], cat=j['cat'], src=j['src'], ut=ut, vol_ok=False)
    if j['cat'] != 'crypto':
        sauts = np.where(np.abs(np.diff(d['c']) / d['c'][:-1]) > 0.30)[0]      # changement de cotation, division…
        if len(sauts):
            for x in 'tohlcv':
                d[x] = d[x][int(sauts[-1]) + 1:]
            if len(d['c']) < 60:
                return None
    return detect.prep(d)


def _pivots(p, k=3):
    return detect.extremes(p, k, True)


def _contacts(p, ec, a, b, med, k=3):
    """Contacts entre a et b : sommets locaux des corps à moins de TOL_T ATR de la ligne, bien distincts.
    ec = écart ligne - corps, à partir de a."""
    out = []
    for q in np.where(ec[:b - a + 1] <= TOL_T * med)[0]:
        i = a + int(q)
        if i != a and p[i] < p[max(0, i - k):min(b + 3, i + k) + 1].max():
            continue
        if out and (i - out[-1] < GAP or ec[out[-1] - a:q + 1].max() < RECUL * med):
            if abs(ec[q]) < abs(ec[out[-1] - a]) and out[-1] != a:
                out[-1] = i
        else:
            out.append(i)
    return out


def _vagues(H, L, atr, seuil=3.0):
    """Grandes vagues (mèches comprises), sans regarder l'avenir : une vague est actée après 3 ATR de retour."""
    out, hi, lo, sens = [], 0, 0, 0
    for i in range(1, len(H)):
        if sens >= 0 and H[i] > H[hi]:
            hi = i
        if sens <= 0 and L[i] < L[lo]:
            lo = i
        if sens >= 0 and i > hi and H[hi] - L[i] >= seuil * atr[i]:
            out.append((hi, 1)); sens, lo = -1, i
        elif sens <= 0 and i > lo and H[i] - L[lo] >= seuil * atr[i]:
            out.append((lo, -1)); sens, hi = 1, i
    out.append((hi, 1) if sens >= 0 else (lo, -1))
    return out


def _retour(d, s, i, A):
    """Part du dernier mouvement rendue par le creux d'avant la cassure (repère : cassure vers le haut).
    Renvoie (part, indice du creux)."""
    a0 = max(0, A - 30)
    H = (d['h'] if s == 1 else -d['l'])[a0:i + 1]
    L = (d['l'] if s == 1 else -d['h'])[a0:i + 1]
    v = _vagues(H[:-1], L[:-1], d['atr'][a0:i])
    k = [q for q in range(len(v)) if v[q][1] == 1]
    if not k or k[-1] == 0:
        return 0.0, i
    h, base = v[k[-1]][0], v[k[-1] - 1][0]
    q = h + int(np.argmin(L[h:]))
    return float((H[h] - L[q]) / max(H[h] - L[base], 1e-12)), a0 + q


def trouver(d, s, depuis=0):
    """Toutes les cassures d'un marché dans un sens (s = 1 : vers le haut), à partir de la bougie `depuis`."""
    n = d['n']
    p = d['bt'] if s == 1 else -d['bb']
    c, o = d['c'] * s, d['o'] * s
    atr = d['atr']
    rng = d['h'] - d['l']
    piv = [i for i in _pivots(p) if i >= 14]
    par_barre = {}
    for x, A in enumerate(piv):
        if A + LONG[1] < depuis or A + LONG[0] >= n:
            continue
        for B in piv[x + 1:]:
            if B - A > LONG[1]:
                break
            pente = (p[B] - p[A]) / (B - A)
            if pente >= 0 or B - A < 10:
                continue
            fin = min(n - 1, A + LONG[1])
            k = np.arange(A, fin + 1)
            L = p[A] + pente * (k - A)
            sup = p[A:fin + 1] - L
            med0 = float(np.median(atr[A:B + 1]))
            dep = np.where(sup > 0.6 * med0)[0]          # première sortie nette de la ligne
            stop = A + (int(dep[0]) if len(dep) else fin - A)
            if stop < max(A + LONG[0], B + 1, depuis):
                continue
            for i in range(max(A + LONG[0], B + 4, depuis), stop + 1):
                e = c[i] - L[i - A]
                if e < CLOTURE * atr[i - 1] or c[i] <= o[i] or (c[i] - o[i]) < CORPS * rng[i]:
                    continue
                med = float(np.median(atr[A:i]))
                if sup[:i - A].max() > TOL_E * med:
                    break
                tc = _contacts(p, -sup, A, i - 4, med)      # un contact est acté 3 bougies plus tard
                if len(tc) < 3:
                    break
                if max(np.diff(tc + [i])) > ABANDON * (i - A):
                    break
                r, q = _retour(d, s, i, A)
                bas = d['l'][q:i + 1].min() if s == 1 else -d['h'][q:i + 1].max()
                x_ = dict(i=i, A=A, B=B, v0=float(p[A] * s), pente=float(pente * s), tc=tc, retour=float(r), creux=int(q),
                          ecart=float(e / atr[i - 1]), etire=float((c[i] - bas) / atr[i]), sens=s, long=i - A)
                g = par_barre.get(i)
                cle = lambda z: (len(z['tc']), z['long'])
                if g is None or cle(x_) > cle(g):
                    par_barre[i] = x_
                break
    return [par_barre[i] for i in sorted(par_barre)]


def filtre(x):
    return x['retour'] >= RETOUR and x['etire'] <= ETIRE


# ───────── scan du moment ─────────
RECENT = {'4h': 6, '1d': 2}      # la cassure date d'au plus 6 bougies H4 ou 2 bougies D1
UTN = {'1d': 'D1', '4h': 'H4'}
UT_MS = {'1d': 86400000, '4h': 14400000}
AGE_MAX = {'1d': 10 * 86400000, '4h': 3 * 86400000}
RENTRE = 0.3                     # retirée si une clôture repasse de l'autre côté de la ligne de plus de 0,3 ATR
LOIN = 6.0                       # retirée quand le prix est parti à plus de 6 ATR de la ligne


def _r(v, k=6):
    v = float(v)
    return float(f"{v:.{k}g}") if np.isfinite(v) else 0.0


def _suite(d, s, bk, ligne):
    """Depuis la cassure : (raison de retrait ou None, indice du retest ou None)."""
    c = d['c'] * s
    touche = (d['l'] if s == 1 else -d['h'])
    a = float(np.nanmedian(d['atr'][max(0, bk - 50):bk + 1]))
    rt = None
    for i in range(bk + 1, d['n']):
        L = ligne(i) * s
        if c[i] < L - RENTRE * a:
            return 'retour derrière la trendline', rt
        if rt is None and i >= bk + 2 and touche[i] <= L + 0.4 * a:
            rt = i
    if c[-1] - ligne(d['n'] - 1) * s > LOIN * a:
        return 'le mouvement est déjà bien parti', rt
    return None, rt


def scanner(sym, ut):
    d = charger(sym, ut)
    if d is None or d['n'] < LONG[0] + 40 or d['cat'] == 'fx':
        return [], None
    rng = d['h'] - d['l']
    if np.median(rng) <= 0 or np.mean(rng <= np.median(rng) * 0.1) > 0.15:       # trop de bougies plates
        return [], None
    out = []
    for s in (1, -1):
        X = [x for x in trouver(d, s, d['n'] - RECENT[ut]) if filtre(x)]
        if not X:
            continue
        x = max(X, key=lambda z: (len(z['tc']), z['long']))
        raison, rt = _suite(d, s, x['i'], lambda i, x=x: x['v0'] + x['pente'] * (i - x['A']))
        if raison:
            continue
        nb = len(x['tc'])
        vide = max(np.diff(x['tc'] + [x['i']])) / x['long']
        note = 60 + 5 * min(nb - 3, 4) + round(10 * (1 - vide / ABANDON)) + min(8, x['long'] // 50) + min(6, round(6 * min(x['retour'], 1)))
        pq = [f"{nb} contacts sur {x['long']} bougies",
              f"dernier {'creux' if s == 1 else 'sommet'} avant la cassure\u00a0: {min(100, round(x['retour'] * 100))}\u00a0% du mouvement précédent effacé",
              f"clôture nette {'au-dessus' if s == 1 else 'en dessous'} de la ligne"]
        out.append(dict(x, sym=d['sym'], tk=d['tk'], ut=ut, cat=d['cat'], nom=NOM[s], note=int(min(note, 99)),
                        pourquoi=pq, retest=rt))
    return out, d


NOM = {1: 'Trendline baissière cassée par le haut', -1: 'Trendline haussière cassée par le bas'}


def scanner_tout(paires):
    tout = []
    for sym, ut in paires:
        if ut in UTS:
            try:
                tout += scanner(sym, ut)[0]
            except Exception as e:
                print('ERR trendline', sym, ut, repr(e))
    tout.sort(key=lambda x: -x['note'])
    return tout


# ───────── géométrie absolue (suivi d'un passage à l'autre) ─────────
def geo_depuis(x, d, depuis):
    T = lambda i: int(d['t'][int(i)])
    L = lambda i: _r(x['v0'] + x['pente'] * (i - x['A']))
    corps = d['bt'] if x['sens'] == 1 else d['bb']
    g = {k: x[k] for k in ('sym', 'tk', 'ut', 'cat', 'sens', 'nom', 'note', 'pourquoi')}
    g.update(depuis=depuis, t_detect=T(d['n'] - 1), t_bk=T(x['i']), ligne=[T(x['A']), L(x['A']), T(x['i']), L(x['i'])],
             touches=[[T(i), _r(corps[i])] for i in x['tc']])
    g['id'] = f"{x['sym']}-{x['ut']}-trendline{'H' if x['sens'] == 1 else 'B'}-{g['t_bk']}".replace(':', '_')
    return g


def idx_t(d, t):
    return max(0, min(int(np.searchsorted(d['t'], t, side='right') - 1), d['n'] - 1))


def _ligne(g, d):
    i0, i1 = idx_t(d, g['ligne'][0]), idx_t(d, g['ligne'][2])
    p = (g['ligne'][3] - g['ligne'][1]) / max(i1 - i0, 1)
    return lambda i: g['ligne'][1] + p * (i - i0)


def meme(g, liste):
    """Même marché, même UT, même sens, cassures à moins de 20 bougies : la même histoire."""
    for h in liste:
        if h['sym'] == g['sym'] and h['ut'] == g['ut'] and h['sens'] == g['sens'] and \
                abs(h['t_bk'] - g['t_bk']) <= 20 * UT_MS[g['ut']] * (1.5 if g['cat'] != 'crypto' else 1):
            return h
    return None


def mettre_a_jour(g, d, ms):
    """Garde l'observation tant qu'elle est valable. Renvoie (g mis à jour | None, raison)."""
    if d['t'][-1] - ms(g['depuis']) > AGE_MAX[g['ut']]:
        return None, 'trop ancienne'
    if d['t'][0] > g['ligne'][0]:
        return None, 'début de la trendline sorti de l\'historique'
    raison, rt = _suite(d, g['sens'], idx_t(d, g['t_bk']), _ligne(g, d))
    if raison:
        return None, raison
    return dict(g, t_retest=int(d['t'][rt]) if rt is not None else None), 'toujours valable'


# ───────── géométrie absolue → entrée de la page ─────────
def page_depuis_geo(g, d):
    n = d['n']
    i0, bk = idx_t(d, g['ligne'][0]), idx_t(d, g['t_bk'])
    a0 = max(0, i0 - 25)
    L = _ligne(g, d)
    fin = min(n - 1, bk + 8)
    haut = g['sens'] == 1
    return {
        'id': g['id'], 'marche': g['tk'], 'cat': g['cat'], 'ut': UTN[g['ut']], 'nom': g['nom'], 'sens': g['sens'],
        'etat': 'retest de la trendline' if g.get('t_retest') else 'cassure récente',
        'note': g['note'], 'pourquoi': g['pourquoi'], 'depuis': g['depuis'],
        'bougies': [[int(d['t'][i]), _r(d['o'][i]), _r(d['h'][i]), _r(d['l'][i]), _r(d['c'][i])] for i in range(a0, n)],
        'lignes': [[i0 - a0, _r(L(i0)), fin - a0, _r(L(fin))]],
        'points': [[idx_t(d, t) - a0, v, '', 1 if haut else -1] for t, v in g['touches']],
        'cassure': bk - a0,
        'retest': idx_t(d, g['t_retest']) - a0 if g.get('t_retest') else None,
    }
