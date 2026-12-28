import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep111_tesla_europe'
D = f'/home/claude/kit/episodes/{EP}'
exec(open(f'{D}/beats_text.py').read())
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json')) if os.path.exists(f'{D}/cx.json') else {}
SS = json.load(open(f'{D}/ss.json')) if os.path.exists(f'{D}/ss.json') else {}
def clip(n, ss=None, cx=None):
    return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
def scr(n): return {"screen": True, "under": clip(n)}
def two(n, word, k=0):
    return {"shots": [clip(n), dict(clip(n + "b"), at_word=w(t, word, k))]}
B = []; it = iter(T)
def beat(bg, overlays, **kw):
    text, say = next(it)
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
TM = "Tesla Mag · 15 déc. 2026"; BV = "Bevolt · 15 déc. 2026"; YF = "Reuters via Yahoo Finance · 15 déc. 2026"; EV = "Electric Vehicles · 15 déc. 2026"
BO = "Reuters via Boursorama · 15 déc. 2026"; CR = "Caroom · 4 déc. 2026"; TH = "Tesla Hubs · nov. 2026"; TN = "Tesla North · 17 nov. 2026"
LB = "Le Blog Auto · 4 déc. 2026"; TMV = "Tesla Mag · 11 déc. 2026 (PFA / AAA Data)"; LA = "L'Automobiliste · 1er déc. 2026"

t = T[0][0]
beat({"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "volant"))]},
     [{"type": "date", "text": "MARDI 15 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
      {"type": "hook_bignum", "value_to": 99, "prefix": "", "suffix": " €", "unit": "PAR MOIS", "label": "La conduite assistée de Tesla",
       "logos": ["TSLA", "TSLA", "TSLA", "TSLA"], "reveal_at_word": w(t, "Tesla"), "count_dur": 1.0}])
t = T[1][0]
beat(two("1", "viennent"),
     [{"type": "bigtitle", "lines": ["L'EUROPE", "DIT OUI"], "at_word": w(t, "oui")},
      {"type": "stock", "key": "TSLA", "name": "Tesla", "sub": "conduite assistée « FSD (supervisée) »", "size": "big", "y": 1480, "at_word": w(t, "lui")},
      {"type": "source", "text": f"vote des États membres au comité technique (TCMV) · {BV} · {TM} · {BO}"}])
t = T[2][0]
beat(two("2", "système"),
     [{"type": "stock", "key": "TSLA", "name": "Tesla", "sub": "conduite assistée « FSD (supervisée) »", "size": "big", "y": 1480, "at_word": w(t, "Tesla")},
      {"type": "bigtitle", "lines": ["FSD", "SUPERVISÉ"], "at_word": w(t, "FSD")},
      {"type": "source", "text": f"appelé « Tesla Conduite Assistée » en Europe · {BV} · {EV}"}])
t = T[3][0]
beat(scr("3"),
     [{"type": "screen_duo",
       "a": {"kicker": "PAYS NÉCESSAIRES", "value_to": 15, "decimals": 0, "prefix": "", "suffix": " / 27", "color": "gold", "desc": "au minimum"},
       "b_at_word": w(t, "65"),
       "b": {"kicker": "POPULATION DE L'UE", "value_to": 65, "decimals": 0, "prefix": "", "suffix": " %", "color": "green", "desc": f"au minimum · {BV} · {EV} · {LB}"}}])
t = T[4][0]
beat(two("4", "soutien"),
     [{"type": "news", "left": "PHILIPPE TABAROT", "right": "4 DÉC.", "tag": "TRANSPORTS",
       "headline": "La France votera pour la conduite assistée de Tesla", "highlight": "votera pour", "sub": "après des essais des services du ministère", "at_word": 0},
      {"type": "source", "text": f"{BV} · {CR} · {TM}"}])
t = T[5][0]
beat(two("5", "conducteur"),
     [{"type": "bigtitle", "lines": ["ET POUR TOI,", "AU VOLANT ?"], "at_word": w(t, "change")}])
t = T[6][0]
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[7][0]
beat(two("7", "responsable"),
     [{"type": "bigtitle", "lines": ["PAS AUTONOME :", "TU ES RESPONSABLE"], "at_word": w(t, "autonome")},
      {"type": "source", "text": f"aide à la conduite de niveau 2 · {BV} · {TM}"}])
t = T[8][0]
beat(two("8", "mains"),
     [{"type": "bigtitle", "lines": ["AU-DELÀ DE 130 KM/H", "MAINS SUR LE VOLANT"], "at_word": w(t, "130")},
      {"type": "source", "text": f"règle validée en novembre · {BV} · {TH} · {TN}"}])
t = T[9][0]
beat(scr("9"),
     [{"type": "screen_counter", "kicker": "PRIX AUX PAYS-BAS", "value_from": 0, "value_to": 99, "decimals": 0,
       "prefix": "", "suffix": " €", "color": "gold", "pill": "PAR MOIS · ABONNEMENT SEULEMENT", "desc": f"1er pays à l'autoriser (RDW, 10 avril 2026) · {TM} · {YF} · {EV}"}])
t = T[10][0]
beat(two("10", "prix"),
     [{"type": "bigtitle", "lines": ["PRIX EN FRANCE :", "PAS ENCORE ANNONCÉ"], "at_word": w(t, "prix")},
      {"type": "source", "text": f"{TM} · {BV}"}])
t = T[11][0]
beat(scr("11"),
     [{"type": "screen_counter", "kicker": "MILLIONS DE KM EN EUROPE", "value_from": 0, "value_to": 226, "decimals": 0,
       "prefix": "", "suffix": " M", "color": "gold", "pill": "« 3 FOIS PLUS SÛR » · CHIFFRE DE TESLA", "desc": f"non vérifié de façon indépendante · {TM} · {EV}"}])
t = T[12][0]
beat(scr("12"),
     [{"type": "screen_duo",
       "a": {"kicker": "TESLA EN FRANCE · NOV. 2025", "value_to": 1591, "decimals": 0, "prefix": "", "suffix": "", "color": "gold", "desc": "immatriculations"},
       "b_at_word": w(t, "multipliées"),
       "b": {"kicker": "NOV. 2026", "value_to": 9211, "decimals": 0, "prefix": "", "suffix": "", "color": "green", "desc": f"+479 % · {TMV} · {LA}"}}])
t = T[13][0]
beat(two("13", "monte"),
     [{"type": "stock", "key": "TSLA", "name": "Tesla", "sub": "Nasdaq · avant l'ouverture", "size": "big", "y": 1480, "at_word": w(t, "Tesla")},
      {"type": "tickers", "title": "TESLA EN BOURSE", "rows": [
         {"name": "Clôture lundi", "pct": "+3,8 %", "at_word": w(t, "lundi"), "up": True},
         {"name": "Avant-Bourse", "pct": "≈ +2 %", "at_word": w(t, "monte"), "up": True}]},
      {"type": "source", "text": f"{EV} · {BO} · {YF}"}])
t = T[14][0]
beat(two("14", "Ensuite"),
     [{"type": "tickers", "title": "LES PROCHAINES ÉTAPES", "rows": [
         {"name": "Commission européenne", "pct": "bientôt", "at_word": w(t, "Commission"), "up": True},
         {"name": "Mise à jour à distance", "pct": "après", "at_word": w(t, "mise"), "up": True},
         {"name": "Prix en France", "pct": "?", "at_word": w(t, "distance"), "up": False}]},
      {"type": "source", "text": f"seulement les Tesla équipées du calculateur HW4 · {BV} · {TM}"}])
t = T[15][0]
beat(two("15", "jamais"),
     [{"type": "bigtitle", "lines": ["TU LUI FERAIS", "CONFIANCE ?"], "at_word": w(t, "confiance")}])
t = T[16][0]
beat({"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Tesla, Europe, Bourse : ce qui compte pour ton argent, trié pour toi", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
spec = {"id": EP, "date_label": "15 décembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum", "hook_formula": "chiffre choc",
        "cta_angle": "Chaque jour, je trie le bruit pour garder ce qui compte pour ton argent", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.bevolt.com/fr-fr/automobile/actualites/voiture-autonome/356995-officiel-la-conduite-assistee-de-tesla-est-enfin-autorisee-en-france/",
                    "https://www.tesla-mag.com/fsd-europe-vote-approuve-conduite-assistee-tesla-15-decembre/",
                    "https://finance.yahoo.com/technology/articles/eu-countries-approve-tesla-assisted-104022482.html",
                    "https://eletric-vehicles.com/tesla/tesla-fsd-wins-eu-countries-approval-tesla-says-rollout-awaits-commission/",
                    "https://www.boursorama.com/bourse/actualites/usa-les-valeurs-a-suivre-a-wall-street-actualise-7bd716d950249af3fcc93a83943507c2",
                    "https://www.caroom.fr/blog/tesla-fsd-la-france-soutiendra-la-conduite-assistee-lors-du-vote-europeen-du-15-decembre-44051.html",
                    "https://www.leblogauto.com/actualites/tesla-fsd-leurope-pourrait-voter-le-15-decembre/",
                    "https://teslahubs.com/fr/blogs/conseils/rdw-approves-tesla-tad-update-hands-on-wheel-above-130-km-h",
                    "https://teslanorth.com/2026/11/17/tesla-assisted-driving-update-hands-on-130-kmh/",
                    "https://www.tesla-mag.com/tesla-europe-novembre-2026-allemagne-royaume-uni-france-norvege/",
                    "https://lautomobiliste.fr/01/12/2026/tesla-ventes-france-novembre-2026-model-y/"],
        "broll_credits": "broll/credits.json", "beats": B}
DROP = {2, 10}
spec["beats"] = [b for i, b in enumerate(B) if i not in DROP]
spec["dropped_beats"] = "FSD (nom du système) et prix français non annoncé, retirés pour la durée"
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(spec["beats"]), "beats OK")
