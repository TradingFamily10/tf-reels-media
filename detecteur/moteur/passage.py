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
    print(f"{len(res)} candidates :")
    for i, f in enumerate(res):
        print(f"  #{i}  {f['tk']} {f['ut']}  {f['nom_fig']} {'haussier' if f['sens'] == 1 else 'baissier'}  ({f['statut']}, note {f['note_fig']})")
    print('planches :', sorted(os.listdir('apercus')) if chemins else 'aucune')


def publier(garder):
    res = json.load(open('candidats.json'))
    idx = [] if garder in ('aucune', '', 'none') else [int(x) for x in garder.split(',')]
    figs = [res[i] for i in idx]
    figs.sort(key=lambda f: -f['note_fig'])
    figs = figs[:MAX_FIGURES]
    data = export.ecrire(figs, os.path.join(DOSSIER, 'detecteur.json'), len(univers.liquides()), HEURES)
    modele = open(os.path.join(ICI, 'page', 'detecteur_modele.html'), encoding='utf-8').read()
    logo = 'data:image/webp;base64,' + base64.b64encode(open(os.path.join(ICI, 'logo160.webp'), 'rb').read()).decode()
    page = modele.replace('/*DONNEES*/null', 'null').replace('/*LOGO*/', logo)
    open(os.path.join(DOSSIER, 'index.html'), 'w', encoding='utf-8').write(page)
    print(f"publié : {len(data['figures'])} figure(s) — {', '.join(f['marche'] + ' ' + f['ut'] for f in data['figures']) or 'aucune'}")


if __name__ == '__main__':
    if sys.argv[1] == 'scan':
        scan()
    elif sys.argv[1] == 'publier':
        publier(sys.argv[2] if len(sys.argv) > 2 else 'aucune')
