"""Zones + divergences RSI (onglet « Zones + divergences » de la leçon), validé avec Clément le 14/12/2026.

On cherche les actifs posés sur un support qualitatif avec une divergence RSI haussière, ou sous une résistance
qualitative avec une divergence RSI baissière. On montre l'observation : pas d'entrée, pas de stop, pas d'objectif.

Zone qualitative (corps des bougies) :
  - niveau horizontal qui a fait réagir le prix au moins 3 fois avant le test actuel,
    OU support devenu résistance (ou l'inverse) avec au moins 2 réactions avant le test actuel ;
  - réactions nettes (le prix repart d'au moins 1,2 ATR), touches étalées dans le temps, zone peu traversée ;
  - le prix est dessus maintenant (support) ou juste dessous (résistance), sans clôture franche de l'autre côté.
Divergence classique seulement, et de qualité (règle de Clément du 14/12/2026) :
  - sur le support : creux égal ou plus bas, RSI plus haut, avec le 1er creux du RSI en survente (≤ 30) ;
  - sous la résistance : sommet égal ou plus haut, RSI plus bas, avec le 1er sommet du RSI en surachat (≥ 70) ;
  - au moins 5 points d'écart de RSI, 8 à 60 bougies entre les deux points, un RSI qui repart d'au moins
    10 points entre les deux, rien qui passe sous (ou au-dessus de) la droite de divergence, ni sur le prix
    ni sur le RSI, et un RSI qui ne refait pas pire après le 2e point.

Suivi à chaque passage : retirée si la zone casse, si le prix s'en éloigne nettement, ou si elle est trop ancienne
(D1 10 j, H4 3 j, H1 1 j, M15 6 h).
"""
from collections import Counter
import numpy as np
import detect

REJ = Counter()   # raisons de rejet (diagnostic)

RECUL_ZONE = 150        # bougies regardées pour trouver les réactions sur la zone
RECENT = 12             # le test actuel de la zone a lieu dans les 12 dernières bougies
ECART_DIV = (8, 60)     # écart (en bougies) entre les deux creux / sommets de la divergence
EXTREME = 30            # 1er point de la divergence : RSI ≤ 30 (survente) ou ≥ 70 (surachat)
ECART_RSI = 5           # écart minimum de RSI entre les deux points
REBOND_RSI = 10         # le RSI remonte (ou redescend) d'au moins 10 points entre les deux points
TOL = 0.4               # demi-largeur de la zone, en ATR
REACTION = 1.2          # une réaction compte si le prix repart d'au moins 1,2 ATR
ELOIGNE = 2.5           # retirée quand le prix s'éloigne de la zone de plus de 2,5 ATR
UTN = {'1d': 'D1', '4h': 'H4', '1h': 'H1', '15m': 'M15', '1w': 'W1'}
AGE_MAX = {'1d': 10 * 86400000, '4h': 3 * 86400000, '1h': 86400000, '15m': 6 * 3600000}


def _r(v, k=6):
    v = float(v)
    return float(f"{v:.{k}g}") if np.isfinite(v) else 0.0


def _min_local(arr, a, b, k=2):
    """Creux locaux (sur arr) dans [a, b]."""
    out = []
    for i in range(max(a, k), min(b, len(arr) - 1 - k) + 1):
        w = arr[i - k:i + k + 1]
        if arr[i] <= w.min() and arr[i] < arr[i - k:i].min():
            out.append(i)
    return out


def trouver(d, haussier, ctx=None):
    """Renvoie la meilleure observation « zone + divergence » dans un sens, ou None.
    Tout est calculé dans un repère où le cas baissier est retourné (on cherche toujours un « creux »)."""
    n = d['n']
    a = float(np.nanmedian(d['atr'][-100:]))
    if not (a > 0) or n < 250:
        return None
    s = 1.0 if haussier else -1.0
    p = d['bb'] * s if haussier else d['bt'] * s          # côté du corps qui touche la zone
    q = d['bt'] * s if haussier else d['bb'] * s          # côté opposé du corps (pour le rebond)
    cc = d['c'] * s
    r = d['rsi'] if haussier else 100 - d['rsi']

    # 1) test actuel : le creux le plus bas des 12 dernières bougies, avec au moins une bougie après lui
    lo = n - RECENT
    j = lo + int(np.argmin(p[lo:n]))
    if j > n - 2 or p[j] > p[j - 3:j].min():
        REJ['pas de creux récent'] += 1
        return None

    # 2) zone : réactions passées (zigzag sur les corps) au niveau du test actuel
    zz = detect.zigzag(d, k=3, seuil=1.0)
    piv = []
    for k, (i, v, typ) in enumerate(zz):
        if i < n - RECUL_ZONE or i > j - 4:
            continue
        pv = v * s
        role = 'test' if (typ == 'L') == haussier else 'autre'
        suivant = zz[k + 1][1] * s if k + 1 < len(zz) else None
        ampl = abs(suivant - pv) if suivant is not None else 0.0
        piv.append((i, pv, role, ampl))
    meilleur = None
    for (_, niv0, _, _) in piv:
        if not (p[j] - 0.5 * a <= niv0 <= p[j] + 0.6 * a):
            continue
        tch = [x for x in piv if abs(x[1] - niv0) <= TOL * a and x[3] >= REACTION * a]
        if not tch:
            continue
        L = float(np.median([x[1] for x in tch] + [p[j]]))
        tch = [x for x in piv if abs(x[1] - L) <= TOL * a and x[3] >= REACTION * a]
        cle = (len(tch), -abs(L - p[j]))
        if meilleur is None or cle > meilleur[0]:
            meilleur = (cle, L, tch)
    if meilleur is None:
        REJ['pas de zone au niveau du test'] += 1
        return None
    _, L, tch = meilleur
    nb = len(tch)
    flip = any(x[2] == 'test' for x in tch + [(j, p[j], 'test', 0)]) and any(x[2] == 'autre' for x in tch)
    if not (nb >= 3 or (flip and nb >= 2)):
        REJ['zone pas assez qualitative'] += 1
        return None
    # le test actuel est bien sur la zone
    if not (L - 0.6 * a <= p[j] <= L + 0.5 * a):
        REJ['test hors de la zone'] += 1
        return None
    # touches étalées, pas toutes groupées au même endroit
    t0, t1 = min(x[0] for x in tch), max(x[0] for x in tch)
    if j - t0 < 30 or (nb >= 3 and t1 - t0 < 20):
        REJ['touches groupées'] += 1
        return None
    # zone respectée : peu de traversées franches (clôtures) depuis la 1re réaction
    cote = np.where(cc[t0:j + 1] > L + 0.5 * a, 1, np.where(cc[t0:j + 1] < L - 0.5 * a, -1, 0))
    cote = cote[cote != 0]
    traversees = int(np.sum(cote[1:] != cote[:-1])) if len(cote) > 1 else 0
    if traversees > 2:
        REJ['zone trop traversée'] += 1
        return None
    # pas de clôture franche de l'autre côté depuis le test, et le prix est encore sur la zone
    if cc[j:].min() < L - 0.5 * a or not (L - 0.3 * a <= cc[n - 1] <= L + 1.3 * a):
        REJ['prix plus sur la zone'] += 1
        return None

    # 3) divergence RSI classique entre un creux précédent i et le test actuel j
    rj = float(r[j - 1:j + 2].min())
    # le RSI ne refait pas plus bas après le 2e creux
    if j + 1 < n and r[j + 1:n].min() < rj - 1:
        REJ['RSI qui refait plus bas après le test'] += 1
        return None
    best = None
    for i in _min_local(p, j - ECART_DIV[1], j - ECART_DIV[0], k=2):
        if not (p[j] <= p[i] + 0.25 * a and p[i] - p[j] <= 2.5 * a):
            continue
        ri = float(r[i - 1:i + 2].min())
        # règle de Clément (14/12) : 1er creux du RSI en survente (≤ 30), 1er sommet en surachat (≥ 70)
        if not (ri <= EXTREME and rj >= ri + ECART_RSI):
            continue
        # deux creux du RSI bien distincts : le RSI remonte nettement entre les deux
        if r[i:j + 1].max() - max(ri, rj) < REBOND_RSI:
            continue
        # rien ne passe sous la droite des deux creux, ni sur le prix ni sur le RSI
        m = np.arange(i + 1, j)
        lp = p[i] + (p[j] - p[i]) * (m - i) / (j - i)
        if np.any(p[m] < lp - 0.15 * a):
            continue
        m2 = np.arange(i + 2, j - 1)
        if len(m2):
            lr = ri + (rj - ri) * (m2 - i) / (j - i)
            if np.any(r[m2] < lr - 1.5):
                continue
        # un vrai rebond entre les deux creux
        if q[i:j + 1].max() - max(p[i], p[j]) < 1.0 * a:
            continue
        cle = (rj - ri, i)
        if best is None or cle > best[0]:
            best = (cle, i, ri)
    if best is None:
        REJ['pas de divergence'] += 1
        return None
    _, i, ri = best

    htf = None
    if ctx is not None:
        z = ctx.sur_zone(L * s)
        if z:
            htf = UTN.get(detect.HTF[d['ut']], '')
    meme = abs(p[i] - p[j]) <= 0.25 * a
    nb_test = sum(1 for x in tch if x[2] == 'test')
    note = 50 + 5 * min(nb, 5) + (8 if flip else 0) + min(rj - ri, 12) + (8 if htf else 0) + (5 if ri <= 25 else 0)
    note = int(round(min(note, 99)))
    if haussier:
        pq = [f"support qui a fait réagir le prix {nb} fois avant" if not flip else
              f"ancienne résistance devenue support ({nb} réactions avant)",
              f"creux {'au même niveau' if meme else 'plus bas'}, RSI plus haut : {ri:.0f} en survente, puis {rj:.0f}"]
    else:
        pq = [f"résistance qui a fait réagir le prix {nb} fois avant" if not flip else
              f"ancien support devenu résistance ({nb} réactions avant)",
              f"sommet {'au même niveau' if meme else 'plus haut'}, RSI plus bas : {100 - ri:.0f} en surachat, puis {100 - rj:.0f}"]
    if htf:
        pq.append(f"zone aussi visible en {htf}")
    return {
        'sym': d['sym'], 'tk': d['tk'], 'ut': d['ut'], 'cat': d['cat'], 'sens': 1 if haussier else -1,
        'type': 'zone_sup' if haussier else 'zone_res',
        'nom': 'Support + divergence haussière' if haussier else 'Résistance + divergence baissière',
        'niv': L * s, 'demi': TOL * a, 'atr': a, 'nb': nb, 'flip': bool(flip), 'nb_test': nb_test,
        'touches': [[int(x[0]), float(x[1] * s)] for x in sorted(tch)],
        'i': int(i), 'j': int(j), 'vi': float(p[i] * s), 'vj': float(p[j] * s),
        'ri': float(ri if haussier else 100 - ri), 'rj': float(rj if haussier else 100 - rj),
        'traversees': traversees, 'htf': htf, 'note': note, 'pourquoi': pq,
    }


def scanner(sym, ut):
    d = detect.charger(sym, ut)
    if d is None or d['n'] < 250:
        return [], None
    rng = d['h'] - d['l']
    if np.mean(rng <= np.median(rng) * 0.1) > 0.15 or np.median(rng) <= 0:
        return [], None
    ctx = detect.Contexte(sym, ut)
    out = []
    for h in (True, False):
        try:
            z = trouver(d, h, ctx)
        except Exception as e:
            print('ERR zone', sym, ut, repr(e))
            z = None
        if z:
            out.append(z)
    return out, d


def scanner_tout(paires):
    tout = []
    for sym, ut in paires:
        z, _ = scanner(sym, ut)
        tout += z
    tout.sort(key=lambda z: -z['note'])
    return tout


# ───────── géométrie absolue (suivi d'un passage à l'autre) ─────────
def geo_depuis_zone(z, d, depuis):
    T = lambda i: int(d['t'][int(i)])
    g = {k: z[k] for k in ('sym', 'tk', 'ut', 'cat', 'sens', 'type', 'nom', 'note', 'pourquoi', 'nb', 'flip')}
    g.update(depuis=depuis, t_detect=T(d['n'] - 1), niv=_r(z['niv']), demi=_r(z['demi']),
             touches=[[T(i), _r(v)] for i, v in z['touches']],
             div=[T(z['i']), _r(z['vi']), round(z['ri'], 1), T(z['j']), _r(z['vj']), round(z['rj'], 1)])
    g['id'] = f"{z['sym']}-{z['ut']}-{z['type']}-{g['div'][3]}".replace(':', '_')
    return g


def idx_t(d, t):
    i = int(np.searchsorted(d['t'], t, side='right') - 1)
    return max(0, min(i, d['n'] - 1))


def meme_zone(g, liste):
    for h in liste:
        if h['sym'] == g['sym'] and h['ut'] == g['ut'] and h['sens'] == g['sens'] and \
                abs(h['niv'] - g['niv']) <= 2 * max(h.get('demi', 0), g.get('demi', 0)):
            return h
    return None


def etat(g, d):
    a = float(np.nanmedian(d['atr'][-50:]))
    dist = (d['c'][-1] - g['niv']) * g['sens'] / a if a > 0 else 0
    if g['sens'] == 1:
        return 'prix posé sur le support' if dist <= 0.6 else 'premier rebond depuis le support'
    return 'prix sous la résistance' if dist <= 0.6 else 'premier repli depuis la résistance'


def mettre_a_jour(g, d, maintenant_ms):
    """Garde l'observation tant qu'elle est valable. Renvoie (g mis à jour | None, raison)."""
    if d['t'][-1] - maintenant_ms(g['depuis']) > AGE_MAX[g['ut']]:
        return None, 'trop ancienne'
    r1, r2 = (g['div'][2], g['div'][5]) if g['sens'] == 1 else (100 - g['div'][2], 100 - g['div'][5])
    if r1 > EXTREME or r2 < r1 + ECART_RSI:
        return None, 'divergence hors des règles de qualité (1er point hors ' + ('survente)' if g['sens'] == 1 else 'surachat)')
    a = float(np.nanmedian(d['atr'][-50:]))
    s = g['sens']
    j = idx_t(d, g['div'][3])
    c = d['c'][j:] * s
    L = g['niv'] * s
    if c.min() < L - 0.5 * a:
        return None, 'support cassé' if s == 1 else 'résistance cassée'
    corps = (d['bb'] if s == 1 else d['bt'])[j + 1:] * s
    if len(corps) and corps.min() < g['div'][4] * s - 0.3 * a:
        return None, 'nouveau creux sous celui de la divergence' if s == 1 else 'nouveau sommet au-dessus de celui de la divergence'
    if d['c'][-1] * s > L + ELOIGNE * a:
        return None, 'le prix s\'est éloigné du support' if s == 1 else 'le prix s\'est éloigné de la résistance'
    return dict(g, etat=etat(g, d)), 'toujours valable'


# ───────── géométrie absolue → entrée de la page ─────────
def page_depuis_geo(g, d):
    n = d['n']
    i_div = idx_t(d, g['div'][0])
    t0 = idx_t(d, g['touches'][0][0]) if g['touches'] else i_div
    a0 = max(0, min(t0, i_div) - 8, n - 200)
    rel = lambda i: int(i) - a0
    e = {
        'id': g['id'], 'marche': g['tk'], 'cat': g['cat'], 'ut': UTN[g['ut']], 'type': g['type'], 'nom': g['nom'],
        'sens': g['sens'], 'etat': g.get('etat') or etat(g, d), 'note': g['note'], 'pourquoi': g['pourquoi'],
        'depuis': g['depuis'],
        'bougies': [[int(d['t'][i]), _r(d['o'][i]), _r(d['h'][i]), _r(d['l'][i]), _r(d['c'][i])] for i in range(a0, n)],
        'rsi': [round(float(d['rsi'][i]), 1) for i in range(a0, n)],
        'zone': [rel(max(a0, t0)), _r(g['niv'] - g['demi']), _r(g['niv'] + g['demi'])],
        'touches': [[rel(idx_t(d, t)), v] for t, v in g['touches'] if idx_t(d, t) >= a0],
        'div': [[rel(i_div), g['div'][1], g['div'][2]], [rel(idx_t(d, g['div'][3])), g['div'][4], g['div'][5]]],
    }
    return e
