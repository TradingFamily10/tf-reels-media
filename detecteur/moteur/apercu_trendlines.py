"""Planches de revue des trendlines cassées (corps des bougies, ligne, contacts, cassure)."""
import os
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import trendlines


def tracer(x, nom):
    d = trendlines.charger(x['sym'], x['ut'])
    A, bk, n = x['A'], x['i'], d['n']
    a = max(0, A - 25)
    w = np.arange(a, n)
    fig, ax = plt.subplots(figsize=(11.7, 5.85), dpi=100)
    up = d['c'][w] >= d['o'][w]
    for m, c in ((up, '#26a69a'), (~up, '#ef5350')):
        ax.vlines(w[m], d['l'][w][m], d['h'][w][m], color=c, lw=0.7)
        ax.bar(w[m], np.maximum((d['bt'] - d['bb'])[w][m], 1e-12), 0.75, d['bb'][w][m], color=c)
    q = np.arange(A, min(n, bk + 9))
    ax.plot(q, x['v0'] + x['pente'] * (q - A), color='k', lw=1.4)
    corps = d['bt'] if x['sens'] == 1 else d['bb']
    ax.plot(x['tc'], corps[x['tc']], 'o', mfc='none', mec='b', ms=9, mew=1.4)
    ax.axvline(bk, ls=':', color='gray')
    ax.set_title(f"{x['tk']} {trendlines.UTN[x['ut']]} — {x['nom']} — note {x['note']}\n"
                 f"{len(x['tc'])} contacts, {x['long']} bougies, cassure il y a {n - 1 - bk} bougie(s)", fontsize=10)
    ax.margins(x=0.01)
    ax.grid(alpha=0.2)
    fig.tight_layout()
    p = os.path.join('apercus', nom)
    fig.savefig(p)
    plt.close(fig)
    return p
