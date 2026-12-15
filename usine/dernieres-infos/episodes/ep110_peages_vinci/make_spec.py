import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep110_peages_vinci'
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
AFP = "AFP via La Libre · 15 déc. 2026"; GAZ = "AFP via La Gazette France · 15 déc. 2026"; MV = "Moneyvox · 15 déc. 2026"
CARA = "Caradisiac · 14 déc. 2026"; ZB = "Zonebourse · 14 déc. 2026"; UP = "Upside · 14 déc. 2026"; E1 = "Europe 1 · 14 déc. 2026"

t = T[0][0]
beat(two("0", "Vinci"),
     [{"type": "date", "text": "MARDI 15 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
      {"type": "bigtitle", "lines": ["PARIS-BORDEAUX", "79,50 € DE PÉAGE ?"], "at_word": 0},
      {"type": "source", "text": f"grille prêtée à Vinci par Le Parisien, non confirmée par Vinci · {AFP} · {ZB}"}])
t = T[1][0]
beat(scr("1"),
     [{"type": "screen_duo",
       "a": {"kicker": "PARIS-BORDEAUX", "value_to": 60.90, "decimals": 2, "prefix": "", "suffix": " €", "color": "gold", "desc": "péage actuel, en voiture"},
       "b_at_word": w(t, "19"),
       "b": {"kicker": "GRILLE PRÊTÉE À VINCI", "value_to": 79.50, "decimals": 2, "prefix": "", "suffix": " €", "color": "red", "desc": f"+18,60 € par trajet · {GAZ} · {CARA}"}}])
t = T[2][0]
beat(two("2", "21,20"),
     [{"type": "tickers", "title": "AIX-NICE · PÉAGE", "rows": [
         {"name": "Tarif actuel", "pct": "21,20 €", "at_word": w(t, "21,20"), "up": True},
         {"name": "Grille prêtée à Vinci", "pct": "34,70 €", "at_word": w(t, "34,70"), "up": False}]},
      {"type": "source", "text": f"révélé par Le Parisien · {AFP} · {CARA}"}])
t = T[3][0]
beat(two("3", "hausse"),
     [{"type": "bigtitle", "lines": ["RÉSEAU ESCOTA (SUD)", "JUSQU'À +61,8 %"], "at_word": w(t, "61,8")},
      {"type": "source", "text": f"projet de grille 2027, jamais validé · {CARA} · {ZB}"}])
t = T[4][0]
beat(scr("4"),
     [{"type": "screen_counter", "kicker": "HAUSSE FIXÉE PAR L'ÉTAT", "value_from": 0, "value_to": 2.5, "decimals": 1,
       "prefix": "+", "suffix": " %", "color": "gold", "pill": "EN MOYENNE · AU 1ER FÉVRIER 2027", "desc": f"Philippe Tabarot, ministre des Transports · {CARA} · {GAZ} · {E1}"}])
t = T[5][0]
beat(two("5", "Le"),
     [{"type": "bigtitle", "lines": ["LE VRAI COUPABLE :", "UN IMPÔT"], "at_word": w(t, "coupable")}])
t = T[6][0]
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[7][0]
beat(scr("7"),
     [{"type": "screen_duo",
       "a": {"kicker": "TAXE AUTOROUTES 2026", "value_to": 4.6, "decimals": 1, "prefix": "", "suffix": " %", "color": "gold", "desc": "des revenus au-delà de 120 M€"},
       "b_at_word": w(t, "12,2"),
       "b": {"kicker": "BUDGET 2027", "value_to": 12.2, "decimals": 1, "prefix": "", "suffix": " %", "color": "red", "desc": f"taux maximal, selon la rentabilité · {UP} · {E1} · {ZB}"}}])
t = T[8][0]
beat(scr("8"),
     [{"type": "screen_counter", "kicker": "EN PLUS POUR L'ÉTAT", "value_from": 0, "value_to": 800, "decimals": 0,
       "prefix": "+", "suffix": " M€", "color": "green", "pill": "PAR AN · ≈ 1,4 Md€ AU TOTAL", "desc": f"taxe sur l'exploitation des infrastructures de transport (TEITLD) · {UP} · {CARA}"}])
t = T[9][0]
beat(scr("9"),
     [{"type": "screen_duo",
       "a": {"kicker": "IMPÔTS DANS UN PÉAGE", "value_to": 45, "decimals": 0, "prefix": "", "suffix": " %", "color": "gold", "desc": "aujourd'hui"},
       "b_at_word": w(t, "50"),
       "b": {"kicker": "AVEC LA NOUVELLE TAXE", "value_to": 50, "decimals": 0, "prefix": "+ de ", "suffix": " %", "color": "red", "desc": f"selon l'ASFA (sociétés d'autoroutes) · {GAZ} · {AFP}"}}])
t = T[10][0]
beat(two("10", "sans"),
     [{"type": "bigtitle", "lines": ["VINCI MENACE", "D'ALLER EN JUSTICE"], "at_word": w(t, "justice")},
      {"type": "source", "text": f"Nicolas Notebaert, Vinci Autoroutes, sur RTL · {E1} · {UP} · {ZB}"}])
t = T[11][0]
beat(two("11", "un"),
     [{"type": "news", "left": "AFP · MARDI 15 DÉC.", "right": "10h17", "tag": "AUTOROUTES",
       "headline": "Vinci veut que l'État prolonge d'un an ses concessions", "highlight": "d'un an", "sub": "fin prévue : Escota 2032 · Cofiroute 2034 · ASF 2036", "at_word": w(t, "nouvelle")},
      {"type": "source", "text": f"{AFP} · {MV} · {GAZ}"}])
t = T[12][0]
beat(two("12", "automobilistes"),
     [{"type": "news", "left": "DAVID AMIEL · TF1", "right": "MARDI", "tag": "GOUVERNEMENT",
       "headline": "« Qu'on cherche à le faire payer à sa place par les automobilistes, c'est hors de question »", "highlight": "hors de question", "at_word": 0},
      {"type": "source", "text": f"ministre de l'Action et des Comptes publics · {GAZ} · {MV}"}])
t = T[13][0]
beat(two("13", "tarifs"),
     [{"type": "date", "text": "1ER FÉVRIER 2027 · NOUVEAUX TARIFS", "at_word": 0},
      {"type": "tickers", "title": "LES PROCHAINES ÉTAPES", "rows": [
         {"name": "Vote du budget", "pct": "à venir", "at_word": w(t, "budget"), "up": True},
         {"name": "Tarifs homologués", "pct": "fin janv.", "at_word": w(t, "tarifs"), "up": True},
         {"name": "Péages : +2,5 % en moyenne", "pct": "1er févr.", "at_word": w(t, "février"), "up": True}]},
      {"type": "source", "text": f"{CARA} · {E1} · {AFP}"}])
t = T[14][0]
beat(two("14", "par"),
     [{"type": "bigtitle", "lines": ["PÉAGE OU IMPÔT :", "QUI PAIERA ?"], "at_word": 1}])
t = T[15][0]
beat({"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Péages, taxe, Vinci : le bras de fer continue, je te dis tout", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
spec = {"id": EP, "date_label": "15 décembre 2026", "brand": "Invest Family Fr", "hook_type": "question", "hook_formula": "question directe",
        "cta_angle": "Les décisions qui pèsent sur ton portefeuille se prennent loin de toi : 22 000 personnes les voient arriver", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.lalibre.be/dernieres-depeches/2026/12/15/autoroutes-vinci-veut-que-letat-prolonge-dun-an-ses-concessions-GABC7RCPGVGK5EU63LTQZGZDPM/",
                    "https://www.lagazettefrance.fr/article/autoroutes-vinci-veut-que-l-etat-prolonge-d-un-an-ses-concessions",
                    "https://www.moneyvox.fr/votre-argent/actualites/111720/autoroutes-vives-discussions-entre-vinci-et-le-gouvernement-sur-les-tarifs-des-peages",
                    "https://www.caradisiac.com/peages-2027-vinci-veut-il-vraiment-augmenter-les-peages-de-61-8-225554.htm",
                    "https://www.zonebourse.com/actualite-bourse/vinci-calme-le-jeu-sur-les-peages-mais-durcit-le-ton-sur-la-fiscalite-ce7850d9d18af02c",
                    "https://www.upside24.com/articles/vinci-hausse-peages-menace-etat-proces",
                    "https://www.europe1.fr/societe/autoroutes-vinci-se-dit-pret-a-batailler-en-justice-contre-letat-1257578",
                    "https://www.moneyvox.fr/bourse/actualites/111719/cac-40-la-bourse-de-paris-attendue-en-leger-recul-a-ouverture-le-15-decembre"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats OK")
