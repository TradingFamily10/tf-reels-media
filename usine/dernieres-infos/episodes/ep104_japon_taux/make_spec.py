import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep104_japon_taux'
D = f'/home/claude/kit/episodes/{EP}'
exec(open(f'{D}/beats_text.py').read())
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json')); SS = json.load(open(f'{D}/ss.json')) if os.path.exists(f'{D}/ss.json') else {}
def clip(n, ss=None, cx=None):
    return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
def scr(n): return {"screen": True, "under": clip(n)}
B = []; i = iter(T)
def beat(bg, overlays, **kw):
    text, say = next(i)
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return text
GE = "Global Eye 24 · 7 déc. 2026"; PO = "Pomegra · 7 déc. 2026"; IB = "IndexBox / Reuters · 10 déc. 2026"; FS = "FinScans / FXStreet · 10 déc. 2026"
TE = "Trading Economics (Trésor US) · sept. 2026"; L3 = "Le360 / AFP · 5 août 2024"; NQ = "Newsquawk · 12 déc. 2026"; AB = "ABC Bourse / Fortune · 9 déc. 2026"

t = T[0][0]
beat({"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "plus"))]},
     [{"type": "date", "text": "DIMANCHE 13 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
      {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["JAPON : TAUX", "AU PLUS HAUT", "DEPUIS 31 ANS ?"]},
      {"type": "ticket", "title": "BANQUE DU JAPON", "subtitle": "Décision vendredi 18 décembre", "rows": [["Taux actuel", "1,25 %"], ["Attendu vendredi", "1,50 %"]],
       "total": ["Plus haut depuis", "1995"], "at_word": w(t, "taux")}])
t = T[1][0]
beat({"shots": [clip("1"), dict(clip("1b"), at_word=w(t, "pire"))]},
     [{"type": "bigtitle", "lines": ["PIRE SÉANCE", "DEPUIS 1987"], "at_word": w(t, "pire")},
      {"type": "source", "text": f"Bourse de Tokyo · {L3}"}])
t = T[2][0]
beat(scr("2"),
     [{"type": "screen_duo", "a": {"kicker": "TAUX DE LA BANQUE DU JAPON", "value_to": 1.25, "decimals": 2, "prefix": "", "suffix": " %", "color": "gold", "desc": "depuis septembre 2026"},
       "b_at_word": w(t, "70"), "b": {"kicker": "ATTENDU VENDREDI", "value_to": 1.5, "decimals": 2, "prefix": "", "suffix": " %", "color": "red", "desc": f"70 économistes sur 70 · {IB}"}}])
t = T[3][0]
beat(scr("4"),
     [{"type": "screen_counter", "kicker": "YENS POUR UN DOLLAR", "value_from": 150, "value_to": 161, "decimals": 0, "prefix": "", "suffix": " ¥", "color": "red",
       "pill": "PLUS BAS DEPUIS 4 MOIS", "desc": f"161,47 ¥ touché la semaine dernière · {IB} · {FS}"}])
t = T[4][0]
beat({"shots": [clip("6"), dict(clip("3"), at_word=w(t, "toucher"))]},
     [{"type": "bigtitle", "lines": ["ET TON ARGENT", "DANS TOUT ÇA ?"], "at_word": w(t, "toucher")}])
t = T[5][0]
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[6][0]
beat(scr("8"),
     [{"type": "screen_counter", "kicker": "DETTE US · EN MD$", "value_from": 0, "value_to": 1063, "decimals": 0, "prefix": "", "suffix": "", "color": "gold",
       "pill": "DÉTENUE PAR LE JAPON", "desc": f"bons du Trésor US · {TE}"}])
t = T[7][0]
beat({"shots": [clip("9"), dict(clip("5"), at_word=w(t, "rentrer"))]},
     [{"type": "bigtitle", "lines": ["L'ARGENT JAPONAIS", "RENTRE AU PAYS ?"], "at_word": w(t, "rentrer")},
      {"type": "source", "text": "Scénario possible, pas une prévision"}])
t = T[8][0]
beat(scr("10"),
     [{"type": "news", "at_word": 0, "left": "TOKYO", "right": "5 AOÛT 2024", "tag": "KRACH",
       "headline": "Le Nikkei s'effondre de 12,4 % après la hausse de taux de la Banque du Japon", "highlight": "12,4 %", "sub": f"{L3}"}])
t = T[9][0]
beat({"shots": [clip("11"), dict(clip("1b"), at_word=w(t, "revendu"), ss=6)]},
     [{"type": "bigtitle", "lines": ["TOUT REVENDU", "EN CATASTROPHE"], "at_word": w(t, "revendu")}])
t = T[10][0]
beat({"shots": [clip("12"), dict(clip("13"), at_word=w(t, "BCE"))]},
     [{"type": "tickers", "title": "LES BANQUES CENTRALES CETTE SEMAINE", "rows": [
         {"name": "Fed · 9 déc.", "pct": "+0,25 pt", "at_word": w(t, "Fed"), "up": True},
         {"name": "BCE · jeu. 17 déc.", "pct": "+0,25 pt ?", "at_word": w(t, "BCE"), "up": True}]},
      {"type": "source", "text": f"Fed 4-4,25 % · {AB} · BCE 2,50 → 2,75 % attendu · {NQ}"}])
t = T[11][0]
beat({"shots": [clip("2b"), dict(clip("14"), at_word=w(t, "serrent"))]},
     [{"type": "bigtitle", "lines": ["3 BANQUES CENTRALES", "SERRENT LA VIS"], "at_word": w(t, "serrent")},
      {"type": "source", "text": f"Banque du Japon : décision vendredi 18 décembre · {GE} · {PO}"}])
t = T[12][0]
beat(clip("15"), [{"type": "bigtitle", "lines": ["FORMALITÉ…", "OU SECOUSSE ?"], "at_word": 1}])
t = T[13][0]
beat({"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Banque du Japon : la décision vient de tomber", "imgs": ["tg_38e4f34b.jpg", "tg_1eaa56f0.jpg", "tg_4b2fa9a8.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
spec = {"id": EP, "date_label": "13 décembre 2026", "brand": "Invest Family Fr", "hook_type": "breaking", "hook_formula": "compte à rebours",
        "cta_angle": "Quand Tokyo bouge c'est la nuit pour nous : moi je veille", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://globaleye24.com/fr/news/bank-of-japan-to-raise-rates-to-1-5-pct-on-18-december-4384",
                    "https://pomegra.io/news/boj-interest-rates-set-for-15-hike-highest-since-1995",
                    "https://www.indexbox.io/fr/blog/bank-of-japan-expected-to-raise-policy-rate-to-15-at-december-17-18-meeting/",
                    "https://finscans.com/fr/news/2026/12/10/le-yen-japonais-senvole-a-16110-alors-que-la-boj-envisage",
                    "https://tradingeconomics.com/united-states/foreign-treasury-holdings-japan",
                    "https://fr.le360.ma/monde/bourses-asiatiques-tokyo-enregistre-la-plus-forte-baisse-de-son-histoire_TRMVB5IQYJBV3LM5MZRL4L5CYI/",
                    "https://www.newsquawk.com/headlines/week-in-focus---14-18th-dec-2026-highlights-include-ecb-boe-boj-us-ppi-us-retail-sales-china-activity-data-and-japanese-inflation"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
