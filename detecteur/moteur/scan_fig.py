"""Scan « figure seule » : uniquement la qualité de la figure chartiste."""
import json, os, sys
from collections import defaultdict, Counter
import detect
REVERS = ('double_sommet', 'double_creux', 'triple_sommet', 'triple_creux', 'ete', 'ete_inv')


def qualite(f):
    det = f['detail']
    has_div = any(c[0] == 'divergence' for c in f['conv'])
    v = f.get('vol_ok')
    ctx = (5 if has_div else 2) + (5 if v is True else 3)
    f['note_fig'] = round(det['bornes'] / 25 * 45 + det['forme'] / 15 * 35 + ctx / 10 * 20)
    pq = []
    t = f['type']
    if t.startswith('tasse'):
        pq.append(('fond arrondi en U' if t == 'tasse' else 'sommet arrondi en U inversé') + ', bords au même niveau')
        pq.append(f"anse qui ne reprend que {round(f['anse'] * 100)} % de la tasse")
        pq.append(f"tendance {'haussière' if f['sens'] == 1 else 'baissière'} avant la tasse")
    elif t not in REVERS:
        pq.append(f"{len(f['touches_haut'])} touches en haut, {len(f['touches_bas'])} en bas")
        if t.startswith('biseau'):
            pq.append('resserrement net des deux bornes')
        else:
            pq.append(f"tendance {'haussière' if f['sens'] == 1 else 'baissière'} avant la figure")
        if f.get('compr') and f['compr'] <= 0.85:
            pq.append(f"bougies qui rétrécissent (-{round((1 - f['compr']) * 100)} %)")
        if f.get('pos'):
            pq.append(f"{'cassure' if f['statut'] != 'mure' else 'prix'} à {round(f['pos'] * 100)} % du chemin vers la pointe")
    else:
        if t.startswith('double'):
            pq.append('deux ' + ('sommets' if f['sens'] == -1 else 'creux') + ' au même niveau, bien espacés')
        elif t.startswith('triple'):
            pq.append('trois ' + ('sommets' if f['sens'] == -1 else 'creux') + ' alignés')
        else:
            pq.append('tête nettement au-delà des épaules, épaules comparables')
            if f.get('pente_cou', 0) > 0.1:
                pq.append('ligne de cou ' + ('légèrement ascendante' if t == 'ete' else 'légèrement descendante'))
        pq.append(f"tendance {'haussière' if f['sens'] == -1 else 'baissière'} à retourner")
    if has_div:
        pq.append('divergence RSI')
    if v is True:
        pq.append('volume qui se tarit')
    f['pourquoi'] = pq
    return f


def scanner_tout(paires=None):
    cat = json.load(open('catalogue.json'))
    if paires is None:
        paires = [(m['id'], ut) for m in cat for ut in ('1d', '4h', '1h', '15m')]
    tout = []
    for sym, ut in paires:
        try:
            figs, d = detect.scanner(sym, ut)
        except Exception as e:
            print('ERR', sym, ut, repr(e)); continue
        best = {}
        for f in figs:
            qualite(f)
            if f['type'] not in best or f['note_fig'] > best[f['type']]['note_fig']:
                best[f['type']] = f
        tout += list(best.values())
    tout.sort(key=lambda f: -f['note_fig'])
    return tout


if __name__ == '__main__':
    detect.MODE_FIGURE = True
    detect.ASSOUPLI = '--assoupli' in sys.argv
    tout = scanner_tout()
    print('figures détectées :', len(tout), dict(Counter(f['ut'] for f in tout)))
    for ut in ('1d', '4h', '1h', '15m'):
        print('\n##', ut)
        for f in [x for x in tout if x['ut'] == ut]:
            print(f"  {f['note_fig']:>3} {f['tk']:<13} {f['nom_fig']:<28} {'↑' if f['sens'] == 1 else '↓'} {f['statut']:<9} | {' · '.join(f['pourquoi'])}")
    json.dump(tout, open('scan_fig.json', 'w'), default=lambda o: o.item() if hasattr(o, 'item') else str(o))
