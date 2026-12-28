"""Graphiques finaux au branding Trading Family (noir et or, logo cercle en haut à droite)."""
import os
from datetime import datetime, timezone
from zoneinfo import ZoneInfo
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
from matplotlib.patches import Rectangle
from PIL import Image
import detect

ICI = os.path.dirname(__file__)
OR = '#F5C33B'
OR_FONCE = '#B8902A'
FOND = '#0A0A0A'
GRIS = '#8C8C8C'
BAISSE = '#4A4A4A'
BLANC = '#F2F2F2'
UTN = {'1d': 'D1', '4h': 'H4', '1h': 'H1', '15m': 'M15'}
PARIS = ZoneInfo('Europe/Paris')
TITRE = fm.FontProperties(fname='/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf')
TEXTE = fm.FontProperties(fname='/usr/share/fonts/opentype/inter/Inter-Regular.otf')
TEXTE_G = fm.FontProperties(fname='/usr/share/fonts/opentype/inter/Inter-SemiBold.otf')
LOGO = np.asarray(Image.open(os.path.join(ICI, 'logo.png')).convert('RGBA'))


def px(v, ref):
    a = abs(ref)
    dec = 2 if a >= 100 else 3 if a >= 10 else 4 if a >= 1 else 5 if a >= 0.1 else 6
    s = f"{v:,.{dec}f}".replace(',', ' ').replace('.', ',')
    return s


def statut_txt(f):
    if f['statut'] == 'retest':
        return 'Retest validé' if f.get('rejet_i') not in (None, 'None') else 'Retest en cours'
    if f['statut'] == 'cassure':
        return 'Cassure franche · retest attendu'
    return 'Figure mûre · en attente de la cassure'


def etat_figure(f):
    t = f.get('type', '')
    cote = 'par le haut' if f['sens'] == 1 else 'par le bas'
    cou = t.startswith(('double', 'triple', 'ete'))
    if f['statut'] == 'mure':
        return 'en formation'
    if f['statut'] == 'formation':
        if t.startswith('tasse'):
            return 'en formation, bord de la tasse à casser'
        return 'en formation, ligne de cou à casser'
    if f['statut'] == 'cassure':
        return f'cassure {cote} en cours'
    quoi = 'du bord de la tasse' if t.startswith('tasse') else ('de la ligne de cou' if cou else 'de la borne')
    return f'cassée {cote}, retest {quoi}'


def tracer(f, chemin, d=None, figure_seule=False, mention=None):
    d = d or detect.charger(f['sym'], f['ut'])
    n = d['n']
    x0 = int(f['x0'])
    a0 = max(0, x0 - max(30, (n - x0) // 3))
    idx = np.arange(a0, n)
    droite = n + max(12, (n - a0) // 6)

    fig = plt.figure(figsize=(16, 10), dpi=100, facecolor=FOND)
    ax = fig.add_axes([0.045, 0.245, 0.83, 0.595], facecolor=FOND)
    for sp in ax.spines.values():
        sp.set_visible(False)
    ax.grid(color='#1C1C1C', lw=0.8)
    ax.tick_params(colors=GRIS, labelsize=11, length=0)
    ax.yaxis.tick_right()

    # bougies
    w = 0.62
    for i in idx:
        hausse = d['c'][i] >= d['o'][i]
        col = OR if hausse else BAISSE
        mech = OR_FONCE if hausse else '#6E6E6E'
        ax.plot([i, i], [d['l'][i], d['h'][i]], color=mech, lw=1.1, zorder=2, solid_capstyle='butt')
        ax.add_patch(Rectangle((i - w / 2, d['bb'][i]), w, max(d['bt'][i] - d['bb'][i], (d['h'][i] - d['l'][i]) * 0.02 + 1e-12),
                               facecolor=col, edgecolor=mech, lw=0.6, zorder=3))
    # moyennes mobiles discrètes
    for k, col, al in (('e20', '#FFE7A3', 0.45), ('e50', '#D9B44A', 0.45), ('e100', '#8F7A3A', 0.5), ('e200', '#FFFFFF', 0.35)):
        ax.plot(idx, d[k][idx], color=col, lw=1.1, alpha=al, zorder=1)

    fin = int(f['bk']) if f['bk'] not in (None, 'None') else n - 1
    # tracés de la figure (sur les corps)
    if 'lignes' in f:
        for cle in ('haut', 'bas'):
            i0, v0, s = f['lignes'][cle]
            deb = int(f.get('debut_drapeau', x0))
            xs = np.array([deb, min(n - 1, fin + 6)])
            ax.plot(xs, v0 + s * (xs - i0), color=BLANC, lw=2.4, zorder=5, solid_capstyle='round')
        th, tb = f['touches_haut'], f['touches_bas']
        ax.scatter(th, d['bt'][th], s=70, color=OR, edgecolor=FOND, lw=1.5, zorder=6)
        ax.scatter(tb, d['bb'][tb], s=70, color=OR, edgecolor=FOND, lw=1.5, zorder=6)
    if 'mat' in f:
        A0, Av, B0, Bv = f['mat']
        ax.annotate('', xy=(B0, Bv), xytext=(A0, Av), arrowprops=dict(arrowstyle='-|>', color=OR, lw=2, ls='--'), zorder=5)
        ax.text((A0 + B0) / 2 - 1, (Av + Bv) / 2, 'Mât', color=OR, fontproperties=TEXTE_G, fontsize=12, ha='right', va='center')
    if 'neck' in f:
        i0, v0, s = f['neck']
        xs = np.array([x0 - 3, n - 1])
        ax.plot(xs, v0 + s * (xs - i0), color=BLANC, lw=2.4, zorder=5)
        ax.text(xs[0], v0 + s * (xs[0] - i0), 'Ligne de cou  ', color=BLANC, fontproperties=TEXTE_G, fontsize=11, ha='right', va='center')
        ext = f['extremes']
        noms = ['Épaule G.', 'Tête', 'Épaule D.'] if f['type'].startswith('ete') else [f"{'Creux' if f['sens'] == 1 else 'Sommet'} {k + 1}" for k in range(len(ext))]
        for k, i in enumerate(ext):
            y = d['bt'][i] if f['sens'] == -1 else d['bb'][i]
            ax.scatter([i], [y], s=80, color=OR, edgecolor=FOND, lw=1.5, zorder=6)
            ax.annotate(noms[k], (i, y), xytext=(0, 14 if f['sens'] == -1 else -18), textcoords='offset points',
                        color=OR, fontproperties=TEXTE_G, fontsize=11, ha='center')
    # cassure et retest
    if f['bk'] not in (None, 'None'):
        bk = int(f['bk'])
        y = d['h'][bk] if f['sens'] == 1 else d['l'][bk]
        ax.annotate('Cassure', (bk, y), xytext=(0, 16 if f['sens'] == 1 else -22), textcoords='offset points',
                    color=BLANC, fontproperties=TEXTE_G, fontsize=11, ha='center',
                    arrowprops=dict(arrowstyle='-', color=GRIS, lw=0.8))
    if f.get('retest_i') not in (None, 'None'):
        ri = int(f['retest_i'])
        y = d['l'][ri] if f['sens'] == 1 else d['h'][ri]
        ax.annotate('Retest', (ri, y), xytext=(0, -24 if f['sens'] == 1 else 18), textcoords='offset points',
                    color=OR, fontproperties=TEXTE_G, fontsize=11, ha='center',
                    arrowprops=dict(arrowstyle='-', color=OR, lw=0.8))

    ref = d['c'][-1]
    if not figure_seule:
        ref = d['c'][-1]
        xa = fin - 2
        ent, sl, tp = f['entree'], f['stop'], f['cible']
        ax.fill_between([xa, droite], min(ent, tp), max(ent, tp), color=OR, alpha=0.08, zorder=0, lw=0)
        ax.fill_between([xa, droite], min(ent, sl), max(ent, sl), color='#FFFFFF', alpha=0.05, zorder=0, lw=0)
        ax.plot([xa, droite], [tp, tp], color=OR, lw=2, zorder=4)
        ax.plot([xa, droite], [ent, ent], color=OR, lw=1.4, ls=(0, (5, 4)), zorder=4)
        ax.plot([xa, droite], [sl, sl], color='#BDBDBD', lw=1.4, ls=(0, (2, 3)), zorder=4)
        lab_ent = 'Cassure à surveiller' if f['statut'] == 'mure' else 'Prix actuel'
        for y, t, col in ((tp, f"Objectif  {px(tp, ref)}", OR), (ent, f"{lab_ent}  {px(ent, ref)}", OR), (sl, f"Invalidation  {px(sl, ref)}", '#BDBDBD')):
            ax.text(droite - 0.5, y, t, color=col, fontproperties=TEXTE_G, fontsize=12, ha='right', va='bottom', zorder=7,
                    bbox=dict(facecolor=FOND, edgecolor='none', pad=1.5, alpha=0.85))

    if figure_seule:
        lo, hi = d['l'][idx].min(), d['h'][idx].max()
        droite = n + 6
    else:
        lo = min(d['l'][idx].min(), sl, tp)
        hi = max(d['h'][idx].max(), sl, tp)
    m = (hi - lo) * 0.05
    ax.set_ylim(lo - m, hi + m)
    ax.set_xlim(a0 - 1, droite)
    ax.yaxis.set_major_formatter(matplotlib.ticker.FuncFormatter(lambda v, p: px(v, ref)))
    # dates
    ticks = np.linspace(a0, n - 1, 6).astype(int)
    fmt = '%d/%m' if f['ut'] in ('1d', '4h') else '%d/%m %Hh'
    ax.set_xticks(ticks)
    ax.set_xticklabels([datetime.fromtimestamp(d['t'][i] / 1000, timezone.utc).astimezone(PARIS).strftime(fmt) for i in ticks],
                       fontproperties=TEXTE, fontsize=11, color=GRIS)
    for lab in ax.get_yticklabels():
        lab.set_fontproperties(TEXTE); lab.set_fontsize(11); lab.set_color(GRIS)

    # en-tête
    fig.text(0.045, 0.93, f"{f['tk']}  ·  {UTN[f['ut']]}", color=BLANC, fontproperties=TITRE, fontsize=34, va='center')
    sens = 'haussier' if f['sens'] == 1 else 'baissier'
    fig.text(0.045, 0.875, f"{f['nom_fig']} {sens}  —  {etat_figure(f) if figure_seule else statut_txt(f)}", color=OR, fontproperties=TEXTE_G, fontsize=19, va='center')
    if mention:
        fig.text(0.045, 0.835, mention, color='#BDBDBD', fontproperties=TEXTE_G, fontsize=15, va='center')
    lax = fig.add_axes([0.905, 0.855, 0.075, 0.12])
    lax.imshow(LOGO); lax.axis('off')

    if figure_seule:
        import textwrap
        fig.text(0.045, 0.165, 'Ce que le scan avait relevé' if mention else 'Pourquoi elle est retenue', color=GRIS, fontproperties=TEXTE, fontsize=13)
        fig.text(0.045, 0.148, textwrap.fill(' · '.join(f['pourquoi']), 95), color=BLANC, fontproperties=TEXTE_G, fontsize=14, va='top', linespacing=1.45)
        fig.text(0.78, 0.165, 'Note du scan' if mention else 'Qualité de la figure', color=GRIS, fontproperties=TEXTE, fontsize=13)
        fig.text(0.78, 0.118, f"{f['note_fig']}/100", color=OR, fontproperties=TITRE, fontsize=22)
    else:
        import textwrap
        conv = textwrap.fill(' · '.join(c[1] for c in f['conv']), 64)
        fig.text(0.045, 0.165, 'Convergences', color=GRIS, fontproperties=TEXTE, fontsize=13)
        fig.text(0.045, 0.148, conv, color=BLANC, fontproperties=TEXTE_G, fontsize=14, va='top', linespacing=1.45)
        fig.text(0.64, 0.165, 'Note qualité', color=GRIS, fontproperties=TEXTE, fontsize=13)
        fig.text(0.64, 0.118, f"{f['note']}/100", color=OR, fontproperties=TITRE, fontsize=22)
        fig.text(0.78, 0.165, 'Objectif / risque', color=GRIS, fontproperties=TEXTE, fontsize=13)
        fig.text(0.78, 0.118, f"{f['rr']:.1f} fois le stop".replace('.', ','), color=OR, fontproperties=TITRE, fontsize=22)
    quand = datetime.fromtimestamp(os.path.getmtime(os.path.join(detect.DATA, f"{f['sym'].replace(':', '_')}_{f['ut']}.json")), timezone.utc).astimezone(PARIS).strftime('%d/%m/%Y à %Hh%M')
    fig.text(0.045, 0.035, f"Trading Family  ·  tracés sur les corps des bougies  ·  données relevées le {quand} (heure de Paris)  ·  détection de figure, pas un conseil d'investissement",
             color='#6A6A6A', fontproperties=TEXTE, fontsize=11)
    fig.savefig(chemin, facecolor=FOND)
    plt.close(fig)
    return chemin


if __name__ == '__main__':
    import json, sys
    figs = json.load(open(sys.argv[1]))
    os.makedirs(os.path.join(ICI, 'test_rendu'), exist_ok=True)
    for k in [int(x) for x in sys.argv[2:]]:
        print(tracer(figs[k], os.path.join(ICI, 'test_rendu', f'test_{k}.png')))
