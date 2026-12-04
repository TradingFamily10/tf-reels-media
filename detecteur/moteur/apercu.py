"""Aperçus rapides (pour la revue à l'œil) des figures détectées."""
import json, sys, os
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import detect

OUT = os.path.join(os.path.dirname(__file__), 'apercus')
os.makedirs(OUT, exist_ok=True)


def tracer(f, nom, d=None):
    d = d or detect.charger(f['sym'], f['ut'])
    n = d['n']
    a0 = max(0, int(f['x0']) - 45)
    idx = np.arange(a0, n)
    fig, ax = plt.subplots(figsize=(13, 6.5), dpi=90)
    for i in idx:
        col = '#26a69a' if d['c'][i] >= d['o'][i] else '#ef5350'
        ax.plot([i, i], [d['l'][i], d['h'][i]], color=col, lw=0.7)
        ax.add_patch(plt.Rectangle((i - 0.35, d['bb'][i]), 0.7, max(d['bt'][i] - d['bb'][i], 1e-9), color=col))
    for k in ('e20', 'e50', 'e100', 'e200'):
        ax.plot(idx, d[k][idx], lw=0.6, alpha=0.6, label=k)
    fin = (f['bk'] if f['bk'] not in (None, 'None') else n - 1)
    fin = int(fin)
    if 'lignes' in f:
        for cle, col in (('haut', 'k'), ('bas', 'k')):
            i0, v0, s = f['lignes'][cle]
            xs = np.array([f['x0'], min(n - 1, fin + 15)])
            ax.plot(xs, v0 + s * (xs - i0), color=col, lw=1.3)
        ax.scatter(f['touches_haut'], d['bt'][f['touches_haut']], marker='v', color='blue', zorder=5)
        ax.scatter(f['touches_bas'], d['bb'][f['touches_bas']], marker='^', color='blue', zorder=5)
    if 'neck' in f:
        i0, v0, s = f['neck']
        xs = np.array([f['x0'], n - 1])
        ax.plot(xs, v0 + s * (xs - i0), color='purple', lw=1.5)
        if 'etiquettes' in f:
            for e in f['etiquettes']:
                ax.scatter([e[0]], [e[1]], color='blue', zorder=5)
                ax.annotate(e[2], (e[0], e[1]), xytext=(0, 10 if e[3] > 0 else -14), textcoords='offset points', ha='center', fontsize=8, color='blue')
        else:
            ax.scatter(f['extremes'], [d['bt'][i] if f['sens'] == -1 else d['bb'][i] for i in f['extremes']], color='blue', zorder=5)
    if 'courbe' in f:
        ax.plot([p[0] for p in f['courbe']], [p[1] for p in f['courbe']], color='purple', lw=1.5)
    if 'mat' in f:
        A0, Av, B0, Bv = f['mat']
        ax.plot([A0, B0], [Av, Bv], color='orange', lw=2)
    if f['bk'] not in (None, 'None'):
        ax.axvline(int(f['bk']), color='gray', ls=':', lw=1)
    for k, col in (('entree', 'goldenrod'), ('stop', 'red'), ('cible', 'green')):
        ax.axhline(f[k], color=col, ls='--', lw=1)
    ax.set_title(f"{f['tk']} {f['ut']} — {f['nom_fig']} {'↑' if f['sens'] == 1 else '↓'} — {f['statut']} — note {f['note']} — RR {f['rr']:.1f}\n"
                 f"conv: {', '.join(c[1] for c in f['conv'])} | échecs: {'; '.join(e.split(':')[1].strip() for e in f.get('echecs', []))}", fontsize=9)
    ax.set_xlim(a0 - 1, n + 3)
    lo = min(d['l'][idx].min(), f['stop'], f['cible']); hi = max(d['h'][idx].max(), f['stop'], f['cible'])
    ax.set_ylim(lo - (hi - lo) * 0.03, hi + (hi - lo) * 0.03)
    ax.grid(alpha=0.2)
    fig.tight_layout()
    p = os.path.join(OUT, nom)
    fig.savefig(p)
    plt.close(fig)
    return p


if __name__ == '__main__':
    src = sys.argv[1]
    k = int(sys.argv[2]) if len(sys.argv) > 2 else 12
    figs = json.load(open(src))[:k]
    for i, f in enumerate(figs):
        print(tracer(f, f"{i:02d}_{f['tk'].replace('/', '')}_{f['ut']}_{f['type']}.png"))
