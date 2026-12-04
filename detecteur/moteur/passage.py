"""Un passage du Détecteur de figures chartistes (Trading Family).

Étape 1 :  python3 passage.py scan
    - télécharge les bougies D1 / H4 / H1 / M15 des ~120 marchés liquides (mêmes sources que le centre de test)
    - détecte les figures (qualité de la figure seule, règles assouplies + règles « à l'œil » codées)
    - écrit candidats.json et des planches de revue dans apercus/planche_N.png (numéro de candidate dans chaque titre)

Revue à l'œil : regarder chaque planche, garder seulement les figures vraiment propres.

Étape 2 :  python3 passage.py publier 0,2,3      (numéros gardés ; « aucune » si rien n'est assez propre)
    - écrit ../detecteur.json (12 figures max, meilleures d'abord) et ../index.html
"""
import json, os, sys, time, threading, urllib.request, urllib.error, base64
ICI = os.path.dirname(os.path.abspath(__file__))
os.chdir(ICI)
sys.path.insert(0, ICI)
import fetch, detect, scan_fig, univers, export

DOSSIER = os.path.dirname(ICI)          # tf-reels-media/detecteur
HEURES = 4
MAX_FIGURES = 12


def telecharger():
    def get_simple(url, data=None):
        req = urllib.request.Request(url, data=json.dumps(data).encode() if data else None,
                                     headers={'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.loads(r.read())
    fetch.get = get_simple
    os.makedirs(fetch.OUT, exist_ok=True)
    erreurs = []

    def travail(liste, pause0):
        pause = pause0
        for m, ut in liste:
            for essai in range(8):
                try:
                    l = fetch.bougies(m, ut, None)
                    json.dump({'sym': m['id'], 'tk': m['tk'], 'nom': m.get('nom', ''), 'cat': m['cat'], 'src': m['src'], 'ut': ut, 'bougies': l},
                              open(os.path.join(fetch.OUT, f"{m['id'].replace(':', '_')}_{ut}.json"), 'w'))
                    pause = max(pause0, pause * 0.97)
                    break
                except urllib.error.HTTPError as e:
                    if e.code == 429:
                        pause = min(6.0, pause * 1.5 + 0.5); time.sleep(10)
                    else:
                        time.sleep(2)
                except Exception:
                    time.sleep(3)
            else:
                erreurs.append((m['id'], ut))
            time.sleep(pause)

    files = {'hl': [], 'gt': [], 'bin': []}
    for m in univers.liquides():
        for ut in ('1d', '4h', '1h', '15m'):
            files[m['src']].append((m, ut))
    th = [threading.Thread(target=travail, args=(files['hl'], 1.2)),
          threading.Thread(target=travail, args=(files['gt'], 0.4)),
          threading.Thread(target=travail, args=(files['bin'], 0.2))]
    [t.start() for t in th]; [t.join() for t in th]
    return erreurs


def scan():
    t0 = time.time()
    err = telecharger()
    print(f"téléchargement : {time.time() - t0:.0f} s, {len(err)} échecs")
    detect.MODE_FIGURE = True
    detect.ASSOUPLI = True
    paires = [(m['id'], ut) for m in univers.liquides() for ut in ('1d', '4h', '1h', '15m')]
    res = scan_fig.scanner_tout(paires)
    json.dump(res, open('candidats.json', 'w'), default=lambda o: o.item() if hasattr(o, 'item') else str(o))
    # planches de revue (4 graphiques par planche)
    import apercu
    from PIL import Image
    os.makedirs('apercus', exist_ok=True)
    for f in os.listdir('apercus'):
        os.remove(os.path.join('apercus', f))
    chemins = []
    for i, f in enumerate(res):
        f2 = dict(f); f2['tk'] = f"#{i} {f['tk']}"
        chemins.append(apercu.tracer(f2, f"{i:02d}.png"))
    if chemins:
        ims = [Image.open(p) for p in chemins]
        w, h = ims[0].size
        for g in range(0, len(ims), 4):
            part = ims[g:g + 4]
            rows = (len(part) + 1) // 2
            s = Image.new('RGB', (w * 2, h * rows), 'white')
            for k, im in enumerate(part):
                s.paste(im, ((k % 2) * w, (k // 2) * h))
            s.save(os.path.join('apercus', f'planche_{g // 4}.png'))
    import suivi
    from datetime import datetime
    from zoneinfo import ZoneInfo
    chemin = os.path.join(DOSSIER, 'detecteur.json')
    en_ligne = [e['geo'] for e in json.load(open(chemin)).get('figures', []) if e.get('geo')] if os.path.exists(chemin) else []
    index = suivi.charger_index(os.path.join(DOSSIER, 'archive'))
    print(f"{len(res)} candidates :")
    for i, f in enumerate(res):
        d = detect.charger(f['sym'], f['ut'])
        g = suivi.geo_depuis_figure(f, d, datetime.now(ZoneInfo('Europe/Paris')).isoformat())
        etiquette = ' — DÉJÀ EN LIGNE (suivie automatiquement)' if suivi.meme_figure(g, en_ligne) else \
            (' — déjà vue puis retirée (ne sera pas republiée)' if suivi.deja_archivee(g, index) else '')
        print(f"  #{i}  {f['tk']} {f['ut']}  {f['nom_fig']} {'haussier' if f['sens'] == 1 else 'baissier'}  ({f['statut']}, note {f['note_fig']}){etiquette}")
    print('planches :', sorted(os.listdir('apercus')) if chemins else 'aucune')


def prochain_passage(maintenant):
    """Heure du prochain passage de la tâche planifiée (toutes les 4 h, à h:33 : 0h33, 4h33, 8h33…)."""
    from datetime import timedelta
    t = maintenant.replace(minute=33, second=0, microsecond=0)
    t = t.replace(hour=(maintenant.hour // 4) * 4)
    while t <= maintenant + timedelta(minutes=5):
        t += timedelta(hours=4)
    return t


def publier(garder):
    """Suivi des figures déjà en ligne + ajout des nouvelles gardées à l'œil + archive pour l'exercice."""
    import suivi
    from datetime import datetime, timedelta
    from zoneinfo import ZoneInfo
    detect.MODE_FIGURE = True
    detect.ASSOUPLI = True
    maintenant = datetime.now(ZoneInfo('Europe/Paris')).replace(second=0, microsecond=0)
    iso = maintenant.isoformat()
    res = json.load(open('candidats.json'))
    idx = [] if garder in ('aucune', '', 'none') else [int(x) for x in garder.split(',')]
    chemin = os.path.join(DOSSIER, 'detecteur.json')
    avant = json.load(open(chemin)) if os.path.exists(chemin) else {'figures': []}
    arch_dir = os.path.join(DOSSIER, 'archive')
    index = suivi.charger_index(arch_dir)
    cache = {}

    def charger(sym, ut):
        if (sym, ut) not in cache:
            cache[(sym, ut)] = detect.charger(sym, ut)
        return cache[(sym, ut)]

    # 1) figures déjà en ligne : on les garde tant qu'elles sont valides
    gardees = []
    for e in avant.get('figures', []):
        g = e.get('geo')
        if not g:
            continue
        d = charger(g['sym'], g['ut'])
        if d is None:
            print(f"  retirée : {g['tk']} {g['ut']} {g['nom']} (données absentes)")
            continue
        g2, raison = suivi.mettre_a_jour(g, d)
        print(f"  {'gardée ' if g2 else 'retirée'} : {g['tk']} {g['ut']} {g['nom']} ({raison})")
        if g2:
            gardees.append(g2)
    # 2) nouvelles figures retenues à l'œil
    nouvelles = []
    for i in idx:
        f = res[i]
        d = charger(f['sym'], f['ut'])
        g = suivi.geo_depuis_figure(f, d, iso)
        if suivi.meme_figure(g, gardees):
            print(f"  #{i} déjà en ligne : {g['tk']} {g['ut']} {g['nom']}")
            continue
        if suivi.deja_archivee(g, index):
            print(f"  #{i} déjà vue puis retirée, pas republiée : {g['tk']} {g['ut']} {g['nom']}")
            continue
        nouvelles.append(g)
        suivi.archiver(g, d, arch_dir, index)
        print(f"  #{i} nouvelle : {g['tk']} {g['ut']} {g['nom']} (archivée)")
    tous = sorted(gardees + nouvelles, key=lambda g: -g['note'])[:MAX_FIGURES]
    figures = []
    for g in tous:
        e = suivi.page_depuis_geo(g, charger(g['sym'], g['ut']))
        e['geo'] = g
        figures.append(e)
    data = {'maj': iso, 'prochain': prochain_passage(maintenant).isoformat(),
            'marches': len(univers.liquides()), 'figures': figures}
    json.dump(data, open(chemin, 'w'), ensure_ascii=False, separators=(',', ':'))
    # 3) archive : suite réelle des figures récentes, 300 maximum
    nb = suivi.completer(arch_dir, index, charger)
    index = suivi.elaguer(arch_dir, index)
    modele = open(os.path.join(ICI, 'page', 'detecteur_modele.html'), encoding='utf-8').read()
    logo = 'data:image/webp;base64,' + base64.b64encode(open(os.path.join(ICI, 'logo160.webp'), 'rb').read()).decode()
    page = modele.replace('/*DONNEES*/null', 'null').replace('/*LOGO*/', logo)
    open(os.path.join(DOSSIER, 'index.html'), 'w', encoding='utf-8').write(page)
    print(f"publié : {len(figures)} figure(s) en ligne ({len(nouvelles)} nouvelle(s), {len(gardees)} gardée(s)) — "
          f"{', '.join(e['marche'] + ' ' + e['ut'] for e in figures) or 'aucune'} ; archive : {len(index)} figure(s), {nb} suite(s) mise(s) à jour")


if __name__ == '__main__':
    if sys.argv[1] == 'scan':
        scan()
    elif sys.argv[1] == 'publier':
        publier(sys.argv[2] if len(sys.argv) > 2 else 'aucune')
