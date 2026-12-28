"""Univers du Détecteur : les ~120 marchés les plus liquides de la plateforme."""
import json, os
cat = json.load(open(os.path.join(os.path.dirname(__file__), 'catalogue.json')))
EXCLUS = {'xyz:GBP', 'xyz:HO', 'xyz:ANT'}   # trop de bougies plates / historique trop court


def liquides():
    v = lambda m: m.get('vol') or 0
    out = []
    out += [m for m in cat if m['src'] == 'bin' and m['id'] in ('BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'XRPUSDT', 'BNBUSDT')]
    out += sorted([m for m in cat if m['src'] == 'hl' and m['cat'] == 'crypto'], key=v, reverse=True)[:45]
    out += [m for m in cat if m['cat'] == 'fx']
    out += [m for m in cat if m['cat'] in ('indices', 'matieres')]
    out += sorted([m for m in cat if m['cat'] == 'actions'], key=v, reverse=True)[:22]
    return [m for m in out if m['id'] not in EXCLUS]


if __name__ == '__main__':
    l = liquides()
    from collections import Counter
    print(len(l), Counter(m['cat'] for m in l))
