"""Exporte les figures retenues au format de la page « Le Détecteur » (bougies + tracés, indices relatifs)."""
import json, math
from datetime import datetime, timezone, timedelta
from zoneinfo import ZoneInfo
import numpy as np
import detect, render

PARIS = ZoneInfo('Europe/Paris')


def r6(v):
    v = float(v)
    if v == 0 or not math.isfinite(v):
        return 0.0
    return float(f"{v:.6g}")


def figure_vers_page(f):
    d = detect.charger(f['sym'], f['ut'])
    n = d['n']
    x0 = int(f['x0'])
    a0 = max(0, x0 - max(30, (n - x0) // 3))
    rel = lambda i: int(i) - a0
    bk = f.get('bk')
    bk = None if bk in (None, 'None') else int(bk)
    out = {
        'id': f"{f['sym']}-{f['ut']}-{f['type']}",
        'marche': f['tk'], 'cat': f['cat'], 'ut': render.UTN[f['ut']],
        'type': f['type'], 'nom': f['nom_fig'], 'sens': int(f['sens']),
        'etat': render.etat_figure(f), 'note': int(f['note_fig']), 'pourquoi': f['pourquoi'],
        'bougies': [[int(d['t'][i]), r6(d['o'][i]), r6(d['h'][i]), r6(d['l'][i]), r6(d['c'][i])] for i in range(a0, n)],
        'ema': {k: [r6(d['e' + k][i]) for i in range(a0, n)] for k in ('20', '50', '100', '200')},
        'cassure': rel(bk) if bk is not None else None,
        'retest': rel(f['retest_i']) if f.get('retest_i') not in (None, 'None') else None,
        'coupe': rel(bk - 1) if bk is not None else rel(n - 1),
        'lignes': [], 'points': [],
    }
    if 'lignes' in f:
        deb = int(f.get('debut_drapeau', x0))
        fin = min(n - 1, (bk if bk is not None else n - 1) + 6)
        for cle in ('haut', 'bas'):
            i0, v0, s = f['lignes'][cle]
            val = lambda i: v0 + s * (i - i0)
            out['lignes'].append([rel(deb), r6(val(deb)), rel(fin), r6(val(fin))])
        out['points'] += [[rel(i), r6(d['bt'][i]), '', 1] for i in f['touches_haut']]
        out['points'] += [[rel(i), r6(d['bb'][i]), '', -1] for i in f['touches_bas']]
    if 'mat' in f:
        A0, Av, B0, Bv = f['mat']
        out['mat'] = [rel(A0), r6(Av), rel(B0), r6(Bv)]
    if 'neck' in f:
        i0, v0, s = f['neck']
        a, b = max(a0, x0 - 3), n - 1
        out['cou'] = [rel(a), r6(v0 + s * (a - i0)), rel(b), r6(v0 + s * (b - i0))]
        ext = f['extremes']
        if f['type'].startswith('ete'):
            noms = ['Épaule G.', 'Tête', 'Épaule D.']
        else:
            noms = [f"{'Creux' if f['sens'] == 1 else 'Sommet'} {k + 1}" for k in range(len(ext))]
        for k, i in enumerate(ext):
            haut = f['sens'] == -1
            out['points'].append([rel(i), r6(d['bt'][i] if haut else d['bb'][i]), noms[k], 1 if haut else -1])
    return out


def ecrire(figs, chemin, marches, heures=4):
    maintenant = datetime.now(PARIS).replace(second=0, microsecond=0)
    data = {
        'maj': maintenant.isoformat(),
        'prochain': (maintenant + timedelta(hours=heures)).isoformat(),
        'marches': marches,
        'figures': [figure_vers_page(f) for f in figs],
    }
    json.dump(data, open(chemin, 'w'), ensure_ascii=False, separators=(',', ':'))
    return data
