"""Aperçus de revue à l'œil des observations « zone + divergence RSI » (prix en haut, RSI en bas)."""
import os
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import detect

OUT = os.path.join(os.path.dirname(__file__), 'apercus')


def tracer(z, nom, d=None):
    os.makedirs(OUT, exist_ok=True)
    d = d or detect.charger(z['sym'], z['ut'])
    n = d['n']
    t0 = min([t[0] for t in z['touches']] + [z['i']])
    a0 = max(0, t0 - 10, n - 200)
    idx = np.arange(a0, n)
    fig, (ax, ar) = plt.subplots(2, 1, figsize=(13, 7.5), dpi=90, sharex=True, gridspec_kw={'height_ratios': [3, 1.1]})
    for i in idx:
        col = '#26a69a' if d['c'][i] >= d['o'][i] else '#ef5350'
        ax.plot([i, i], [d['l'][i], d['h'][i]], color=col, lw=0.7)
        ax.add_patch(plt.Rectangle((i - 0.35, d['bb'][i]), 0.7, max(d['bt'][i] - d['bb'][i], 1e-12), color=col))
    for k in ('e20', 'e50', 'e200'):
        ax.plot(idx, d[k][idx], lw=0.6, alpha=0.5)
    L, h = z['niv'], z['demi']
    ax.axhspan(L - h, L + h, xmin=0, xmax=1, color='gold', alpha=0.25)
    ax.axhline(L, color='goldenrod', lw=1, ls='--')
    tx = [t[0] for t in z['touches'] if t[0] >= a0]
    ax.scatter(tx, [t[1] for t in z['touches'] if t[0] >= a0], marker='o', s=60, facecolor='none', edgecolor='blue', lw=1.8, zorder=6)
    ax.plot([z['i'], z['j']], [z['vi'], z['vj']], color='purple', lw=2.2, zorder=7)
    ax.scatter([z['i'], z['j']], [z['vi'], z['vj']], color='purple', zorder=8)
    ax.set_title(f"{z['tk']} {z['ut']} — {z['nom']} — note {z['note']}\n"
                 f"{z['nb']} réactions avant{' (S/R inversé)' if z['flip'] else ''} · {z['traversees']} traversée(s) · "
                 f"RSI {z['ri']:.0f} → {z['rj']:.0f}{' · zone ' + z['htf'] if z.get('htf') else ''}", fontsize=10)
    ax.set_xlim(a0 - 1, n + 3)
    ax.grid(alpha=0.2)
    ar.plot(idx, d['rsi'][idx], color='#555', lw=1)
    for v in (30, 50, 70):
        ar.axhline(v, color='gray', lw=0.6, ls=':')
    ar.plot([z['i'], z['j']], [z['ri'], z['rj']], color='purple', lw=2.2)
    ar.scatter([z['i'], z['j']], [z['ri'], z['rj']], color='purple', zorder=5)
    ar.set_ylim(10, 90)
    ar.set_ylabel('RSI 14')
    ar.grid(alpha=0.2)
    fig.tight_layout()
    p = os.path.join(OUT, nom)
    fig.savefig(p)
    plt.close(fig)
    return p
