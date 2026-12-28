"""Suivi des figures publiées (onglet « Je regarde les figures ») et archive (onglet « Je trouve la figure »).

- Chaque figure publiée garde sa géométrie en temps absolu (« geo ») : elle reste en ligne tant qu'elle est valide,
  avec son état mis à jour, et sort si elle casse dans le mauvais sens, si le prix revient dans la figure après la
  cassure, si son objectif est atteint ou si elle est trop ancienne (D1 10 j, H4 3 j, H1 1 j, M15 6 h).
- Chaque nouvelle figure est archivée avec son graphique figé au moment de la détection ; les passages suivants
  ajoutent la suite réelle (20 bougies). 300 figures au maximum.
"""
import json, os
from datetime import datetime
from zoneinfo import ZoneInfo
import numpy as np
import detect, render

PARIS = ZoneInfo('Europe/Paris')
UT_MS = {'1d': 86400000, '4h': 14400000, '1h': 3600000, '15m': 900000}
AGE_MAX = {'1d': 10 * 86400000, '4h': 3 * 86400000, '1h': 86400000, '15m': 6 * 3600000}
SUITE = 20
ARCHIVE_MAX = 300


def r6(v):
    v = float(v)
    return float(f"{v:.6g}") if np.isfinite(v) else 0.0


def ms(iso):
    return int(datetime.fromisoformat(iso).timestamp() * 1000)


def idx_t(d, t):
    i = int(np.searchsorted(d['t'], t, side='right') - 1)
    return max(0, min(i, d['n'] - 1))


def ligne(d, L):
    i0, i1 = idx_t(d, L[0]), idx_t(d, L[2])
    s = 0.0 if i1 == i0 else (L[3] - L[1]) / (i1 - i0)
    return lambda i: L[1] + s * (i - i0)


# ───────── figure du détecteur → géométrie absolue ─────────
def geo_depuis_figure(f, d, depuis):
    T = lambda i: int(d['t'][int(i)])
    n = d['n']
    bk = f.get('bk')
    bk = None if bk in (None, 'None') else int(bk)
    fin = int(f['fin'])
    g = {
        'sym': f['sym'], 'tk': f['tk'], 'ut': f['ut'], 'cat': f['cat'], 'type': f['type'], 'nom': f['nom_fig'],
        'sens': int(f['sens']), 'note': int(f['note_fig']), 'pourquoi': f['pourquoi'], 'statut': f['statut'],
        'depuis': depuis, 't_x0': T(f['x0']), 't_fin': T(fin), 't_detect': T(n - 1),
        't_bk': T(bk) if bk is not None else None,
        't_retest': T(f['retest_i']) if f.get('retest_i') not in (None, 'None') else None,
        'cible': r6(f['cible']), 'points': [],
    }
    g['id'] = f"{f['sym']}-{f['ut']}-{f['type']}-{g['t_x0']}".replace(':', '_')
    if 'lignes' in f:
        g['t_deb'] = T(f.get('debut_drapeau', f['x0']))
        g['lignes'] = []
        for cle in ('haut', 'bas'):
            i0, v0, s = f['lignes'][cle]
            j = fin if fin > i0 else n - 1
            g['lignes'].append([T(i0), r6(v0), T(j), r6(v0 + s * (j - i0))])
        g['points'] += [[T(i), r6(d['bt'][i]), '', 1] for i in f['touches_haut']]
        g['points'] += [[T(i), r6(d['bb'][i]), '', -1] for i in f['touches_bas']]
    if 'mat' in f:
        A0, Av, B0, Bv = f['mat']
        g['mat'] = [T(A0), r6(Av), T(B0), r6(Bv)]
    if 'courbe' in f:
        g['courbe'] = [[T(i), r6(v)] for i, v in f['courbe']]
    if 'cou_nom' in f:
        g['cou_nom'] = f['cou_nom']
    if 'neck' in f and 'etiquettes' in f:
        i0, v0, s = f['neck']
        j = fin if fin > i0 else n - 1
        g['cou'] = [T(i0), r6(v0), T(j), r6(v0 + s * (j - i0))]
        g['points'] += [[T(e[0]), r6(e[1]), e[2], int(e[3])] for e in f['etiquettes']]
        g['cle_v'] = r6(f['cle_v'])
    elif 'neck' in f:
        i0, v0, s = f['neck']
        j = fin if fin > i0 else n - 1
        g['cou'] = [T(i0), r6(v0), T(j), r6(v0 + s * (j - i0))]
        ext = f['extremes']
        haut = g['sens'] == -1
        noms = ['Épaule G.', 'Tête', 'Épaule D.'] if f['type'].startswith('ete') else \
            [f"{'Sommet' if haut else 'Creux'} {k + 1}" for k in range(len(ext))]
        for k, i in enumerate(ext):
            g['points'].append([T(i), r6(d['bt'][i] if haut else d['bb'][i]), noms[k], 1 if haut else -1])
        g['cle_v'] = r6(d['bt'][ext[-1]] if haut else d['bb'][ext[-1]])
    return g


# ───────── validité et état à chaque passage ─────────
def mettre_a_jour(g, d):
    n = d['n']
    if d['t'][-1] - ms(g['depuis']) > AGE_MAX[g['ut']]:
        return None, 'trop ancienne'
    a = float(np.nanmedian(d['atr'][-50:]))
    sens = g['sens']
    c = d['c']
    start = idx_t(d, g['t_fin']) + 1
    bk = idx_t(d, g['t_bk']) if g.get('t_bk') else None
    if 'lignes' in g:
        U, Dn = ligne(d, g['lignes'][0]), ligne(d, g['lignes'][1])
        borne, oppo = (U, Dn) if sens == 1 else (Dn, U)
        for i in range(start, n):
            if bk is None:
                if (sens == 1 and c[i] > borne(i) + 0.1 * a) or (sens == -1 and c[i] < borne(i) - 0.1 * a):
                    bk = i
                elif (sens == 1 and c[i] < oppo(i) - 0.1 * a) or (sens == -1 and c[i] > oppo(i) + 0.1 * a):
                    return None, 'cassée dans le mauvais sens'
            elif i > bk and ((sens == 1 and c[i] < borne(i) - 0.15 * a) or (sens == -1 and c[i] > borne(i) + 0.15 * a)):
                return None, 'retour dans la figure après la cassure'
        if bk is None and U(n - 1) - Dn(n - 1) <= 0:
            return None, 'pointe atteinte sans cassure'
        ref = borne
    elif 'cou' in g:
        N = ligne(d, g['cou'])
        for i in range(start, n):
            if bk is None:
                if (sens == 1 and c[i] > N(i)) or (sens == -1 and c[i] < N(i)):
                    bk = i
                elif (sens == 1 and c[i] < g['cle_v'] - 0.3 * a) or (sens == -1 and c[i] > g['cle_v'] + 0.3 * a):
                    return None, 'anse enfoncée' if g['type'].startswith('tasse') else 'dernier extrême dépassé'
            elif i > bk and ((sens == 1 and c[i] < N(i) - 0.15 * a) or (sens == -1 and c[i] > N(i) + 0.15 * a)):
                return None, ('retour sous le bord de la tasse' if g['type'] == 'tasse' else 'retour au-dessus du bord de la tasse'
                              if g['type'] == 'tasse_inv' else 'retour de l\'autre côté de la ligne de cou')
        ref = N
    else:
        return None, 'géométrie inconnue'
    if bk is not None:
        if (sens == 1 and d['h'][bk:].max() >= g['cible']) or (sens == -1 and d['l'][bk:].min() <= g['cible']):
            return None, 'objectif de la figure atteint'
        rt = None
        for i in range(bk + 1, n):
            if (sens == 1 and d['l'][i] <= ref(i) + 0.4 * a) or (sens == -1 and d['h'][i] >= ref(i) - 0.4 * a):
                rt = i
                break
        g = dict(g, t_bk=int(d['t'][bk]), t_retest=int(d['t'][rt]) if rt is not None else None,
                 statut='retest' if rt is not None else 'cassure')
    return g, 'toujours valide'


def meme_figure(g, liste):
    pas = UT_MS[g['ut']]
    for h in liste:
        if h['sym'] == g['sym'] and h['ut'] == g['ut'] and h['type'] == g['type'] and abs(h['t_x0'] - g['t_x0']) <= 15 * pas:
            return h
    return None


# ───────── géométrie absolue → entrée de la page ─────────
def page_depuis_geo(g, d, t_max=None, coupe_t=None, fin_lignes_t=None):
    n_eff = idx_t(d, t_max) + 1 if t_max else d['n']
    x0 = idx_t(d, g['t_x0'])
    a0 = max(0, x0 - max(30, (n_eff - x0) // 3))
    rel = lambda i: int(i) - a0
    bk = idx_t(d, g['t_bk']) if g.get('t_bk') else None
    if bk is not None and bk >= n_eff:
        bk = None
    e = {
        'id': g['id'], 'marche': g['tk'], 'cat': g['cat'], 'ut': render.UTN[g['ut']], 'type': g['type'],
        'nom': g['nom'], 'sens': g['sens'], 'etat': render.etat_figure({'statut': g['statut'], 'sens': g['sens'], 'type': g['type']}),
        'note': g['note'], 'pourquoi': g['pourquoi'], 'depuis': g['depuis'],
        'bougies': [[int(d['t'][i]), r6(d['o'][i]), r6(d['h'][i]), r6(d['l'][i]), r6(d['c'][i])] for i in range(a0, n_eff)],
        'ema': {k: [r6(d['e' + k][i]) for i in range(a0, n_eff)] for k in ('20', '50', '100', '200')},
        'cassure': rel(bk) if bk is not None else None,
        'retest': None, 'lignes': [], 'points': [],
    }
    if g.get('t_retest'):
        ri = idx_t(d, g['t_retest'])
        if ri < n_eff:
            e['retest'] = rel(ri)
    if coupe_t is not None:
        e['coupe'] = rel(idx_t(d, coupe_t))
    else:
        e['coupe'] = rel(bk - 1) if bk is not None else rel(n_eff - 1)
    limite = idx_t(d, fin_lignes_t) if fin_lignes_t else n_eff - 1
    if 'lignes' in g:
        deb = max(a0, idx_t(d, g['t_deb']))
        fl = min(n_eff - 1, (bk if bk is not None else limite) + 6)
        for L in g['lignes']:
            f = ligne(d, L)
            e['lignes'].append([rel(deb), r6(f(deb)), rel(fl), r6(f(fl))])
    if g.get('courbe'):
        e['courbe'] = [[rel(idx_t(d, t)), v] for t, v in g['courbe'] if a0 <= idx_t(d, t) < n_eff]
    if g.get('cou_nom'):
        e['cou_nom'] = g['cou_nom']
    if 'mat' in g:
        e['mat'] = [rel(max(a0, idx_t(d, g['mat'][0]))), g['mat'][1], rel(idx_t(d, g['mat'][2])), g['mat'][3]]
    if 'cou' in g:
        N = ligne(d, g['cou'])
        aa, bb = max(a0, x0 - 3), min(n_eff - 1, limite + 6)
        e['cou'] = [rel(aa), r6(N(aa)), rel(bb), r6(N(bb))]
    for p in g['points']:
        i = idx_t(d, p[0])
        if a0 <= i < n_eff:
            e['points'].append([rel(i), p[1], p[2], p[3]])
    return e


# ───────── archive ─────────
def charger_index(dossier):
    f = os.path.join(dossier, 'index.json')
    return json.load(open(f)) if os.path.exists(f) else []


def deja_archivee(g, index):
    pas = UT_MS[g['ut']]
    for h in index:
        if h['sym'] == g['sym'] and h['ut'] == g['ut'] and h['type'] == g['type'] and abs(h['t_x0'] - g['t_x0']) <= 15 * pas:
            return True
    return False


def archiver(g, d, dossier, index):
    os.makedirs(dossier, exist_ok=True)
    bk = idx_t(d, g['t_bk']) if g.get('t_bk') else None
    coupe_t = int(d['t'][bk - 1]) if bk is not None else g['t_detect']
    fiche = {'geo': g, 'coupe_t': coupe_t, 'suite_jusqua': g['t_detect'] + SUITE * UT_MS[g['ut']], 'complete': False}
    fiche['figure'] = page_depuis_geo(g, d, t_max=g['t_detect'], coupe_t=coupe_t, fin_lignes_t=g['t_detect'])
    json.dump(fiche, open(os.path.join(dossier, g['id'] + '.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    index.insert(0, {'id': g['id'], 'sym': g['sym'], 'ut': g['ut'], 'type': g['type'], 't_x0': g['t_x0'],
                     'marche': g['tk'], 'nom': g['nom'], 'cat': g['cat'], 'publie': g['depuis']})


def completer(dossier, index, charger):
    """Ajoute la suite réelle (20 bougies) aux figures archivées récentes. Renvoie le nombre de fiches complétées."""
    nb = 0
    for h in index:
        f = os.path.join(dossier, h['id'] + '.json')
        if not os.path.exists(f):
            continue
        fiche = json.load(open(f))
        if fiche.get('complete'):
            continue
        d = charger(h['sym'], h['ut'])
        if d is None:
            continue
        g = fiche['geo']
        t_max = min(int(d['t'][-1]), fiche['suite_jusqua'])
        fiche['figure'] = page_depuis_geo(g, d, t_max=t_max, coupe_t=fiche['coupe_t'], fin_lignes_t=g['t_detect'])
        fiche['complete'] = int(d['t'][-1]) >= fiche['suite_jusqua']
        json.dump(fiche, open(f, 'w'), ensure_ascii=False, separators=(',', ':'))
        nb += 1
    return nb


def elaguer(dossier, index):
    garde, retire = index[:ARCHIVE_MAX], index[ARCHIVE_MAX:]
    for h in retire:
        f = os.path.join(dossier, h['id'] + '.json')
        if os.path.exists(f):
            os.remove(f)
    json.dump(garde, open(os.path.join(dossier, 'index.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    return garde
