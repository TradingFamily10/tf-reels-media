import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep73_buffett_heritage'
D = f'/home/claude/kit/episodes/{EP}'
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json')) if os.path.exists(f'{D}/cx.json') else {}
SS = json.load(open(f'{D}/ss.json')) if os.path.exists(f'{D}/ss.json') else {}
INS = json.load(open(f'{D}/inset.json')) if os.path.exists(f'{D}/inset.json') else {}
def clip(n, ss=None, cx=None):
    d = {"clip": f"b{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
    if n in INS: d["inset"] = INS[n]
    return d
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def beat(text, say, bg, overlays, **kw):
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return b
AJ = "Al Jazeera · 1er déc. 2026"
INV = "Investing.com · 1er déc. 2026"
YF = "Yahoo Finance · 1er déc. 2026"
LB = "Longbridge · 2 déc. 2026"
FO = "Fortune · 1er déc. 2026"
ABC = "ABC News · 1er déc. 2026"
XH = "Xinhua · 2 déc. 2026"

# 0 — accroche (bignum, formule « chiffre choc »)
t = "1 200 milliards de dollars. Et l'homme qui les a bâtis vient de s'éteindre."
beat(t, "Mille deux cents milliards de dollars... Et l'homme qui les a bâtis vient de s'éteindre.",
     {"shots": [clip("0"), {**clip("0b"), "at_word": w(t, "Et")}]},
     [{"type": "hook_bignum", "value_to": 1200, "prefix": "", "suffix": " Md$", "unit": "BERKSHIRE HATHAWAY",
       "label": "Valeur en Bourse à la clôture de mardi", "logos": ["BRK", "AAPL", "KO"],
       "reveal_at_word": w(t, "bâtis"), "count_dur": 1.1}])

t = "Warren Buffett est mort ce mardi, à 96 ans."
beat(t, "Warren Buffett est mort ce mardi, à quatre-vingt-seize ans.",
     clip("1"),
     [{"type": "date", "text": "Mardi 1er décembre 2026 · Omaha", "until_beat": 1},
      {"type": "news", "at_word": w(t, "Buffett"), "left": "BERKSHIRE HATHAWAY", "right": "1ER DÉC.", "tag": "OFFICIEL",
       "headline": "Warren Buffett est mort « paisiblement » à 96 ans, annonce Berkshire Hathaway",
       "highlight": "à 96 ans", "sub": f"{AJ} · {INV} · {ABC}"}])

t = "En 1965, il prend le contrôle d'une petite usine textile : Berkshire Hathaway."
beat(t, "En mille neuf cent soixante-cinq, il prend le contrôle d'une petite usine textile... Berkshire Hathaway.",
     clip("3"),
     [{"type": "stock", "key": "BRK", "name": "Berkshire Hathaway", "sub": "Contrôle pris en 1965", "at_word": w(t, "Berkshire")},
      {"type": "source", "text": f"{YF} · {AJ}"}])

t = "Pendant 60 ans, près de 20 % par an en moyenne. Presque deux fois le marché américain."
beat(t, "Pendant soixante ans, près de vingt pour cent par an en moyenne... Presque deux fois le marché américain.",
     scr("4"),
     [{"type": "screen_counter", "kicker": "BERKSHIRE · RENDEMENT ANNUEL MOYEN", "value_from": 0, "value_to": 20, "decimals": 0,
       "prefix": "≈ ", "suffix": " %", "color": "green", "pill": "PRESQUE 2× LE S&P 500",
       "desc": f"Sur six décennies · {YF} · {INV} · {AJ}"}])

t = "Apple, Coca-Cola, American Express, Bank of America, Chevron : son empire est partout."
beat(t, "Apple, Coca-Cola, American Express, Bank of America, Chevron... son empire est partout.",
     scr("5"),
     [{"type": "screen_logos", "kicker": "APPLE · N°1 DU PORTEFEUILLE", "value_from": 0, "value_to": 25, "decimals": 0,
       "prefix": "≈ ", "suffix": " %", "color": "gold", "pill": "≈ UN QUART DU PORTEFEUILLE",
       "keys": ["AAPL", "KO", "AXP", "BAC", "CVX"], "desc": f"Plus grosses lignes cotées · {INV} · {YF}"}])

t = "Alors, que devient la machine sans son fondateur ?"
beat(t, "Alors... que devient la machine, sans son fondateur ?",
     clip("6"),
     [{"type": "bigtitle", "lines": ["ET MAINTENANT,", "SANS LUI ?"], "at_word": 1}])

t = "Cette succession, je la suis en direct sur mon Telegram. Lien en bio."
beat(t, "Cette succession, je la suis en direct sur mon Telegram. Lien en bio.",
     clip("7"),
     [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Premier signal cette nuit : l'action Berkshire glisse d'environ 1 % après la clôture."
beat(t, "Premier signal, cette nuit... l'action Berkshire glisse d'environ un pour cent après la clôture.",
     clip("8"),
     [{"type": "stock", "key": "BRK", "name": "Berkshire Hathaway", "sub": "BRK.B · après la clôture", "pct": "≈ −1 %", "up": False, "at_word": w(t, "Berkshire")},
      {"type": "source", "text": f"{LB} · {YF}"}])

t = "Rien à voir avec mai 2025 : l'annonce de sa retraite avait coûté près de 5 % en une séance."
beat(t, "Rien à voir avec mai deux mille vingt-cinq... l'annonce de sa retraite avait coûté près de cinq pour cent en une séance.",
     scr("9"),
     [{"type": "screen_duo",
       "a": {"kicker": "MAI 2025 · RETRAITE ANNONCÉE", "value_to": -4.9, "decimals": 1, "prefix": "", "suffix": " %", "color": "red",
             "desc": "Action A, en une séance"},
       "b_at_word": w(t, "5"),
       "b": {"kicker": "CETTE NUIT · APRÈS SA MORT", "value_to": -1, "decimals": 0, "prefix": "≈ ", "suffix": " %", "color": "gold",
             "desc": f"Action B, hors séance · {LB} · {YF}"}}])

t = "Car le relais est prêt : Greg Abel dirige le groupe depuis janvier, son fils Howard préside le conseil."
beat(t, "Car le relais est prêt... Greg Abel dirige le groupe depuis janvier, son fils Howard préside le conseil.",
     clip("10"),
     [{"type": "news", "at_word": w(t, "Abel"), "left": "BERKSHIRE · SUCCESSION", "right": "2026", "tag": "RELAIS",
       "headline": "Greg Abel, directeur général depuis le 1er janvier 2026. Howard Buffett, président du conseil depuis septembre.",
       "highlight": "depuis le 1er janvier 2026", "sub": f"{YF} · {LB} · {ABC}"}])

t = "Et dans les coffres dort un trésor : plus de 350 milliards de dollars de cash."
beat(t, "Et dans les coffres, dort un trésor... plus de trois cent cinquante milliards de dollars de cash.",
     scr("11"),
     [{"type": "screen_counter", "kicker": "BERKSHIRE · TRÉSORERIE", "value_from": 100, "value_to": 350, "decimals": 0,
       "prefix": "+ de ", "suffix": " Md$", "color": "gold", "pill": "FIN SEPTEMBRE 2026",
       "desc": f"{LB} · {YF} (AP, Reuters)"}])

t = "Pile au moment où le marché parie à près de 90 % sur une hausse des taux de la Fed, le 9 décembre."
beat(t, "Pile au moment où le marché parie à près de quatre-vingt-dix pour cent sur une hausse des taux de la Fède, le neuf décembre.",
     scr("12"),
     [{"type": "screen_counter", "kicker": "FED · HAUSSE DE 0,25 POINT", "value_from": 40, "value_to": 90, "decimals": 0,
       "prefix": "≈ ", "suffix": " %", "color": "red", "pill": "DÉCISION LE 9 DÉCEMBRE",
       "desc": f"CME FedWatch · {XH}"}])

t = "Le vrai verdict tombe aujourd'hui à 15 h 30, à l'ouverture de Wall Street."
beat(t, "Le vrai verdict tombe aujourd'hui, à quinze heures trente, à l'ouverture de Wall Street.",
     clip("13"),
     [{"type": "date", "text": "Mer. 2/12 · 15 h 30 : 1re séance complète sans Buffett", "at_word": 0}])

t = "Et toi : sans Buffett, Berkshire garde-t-elle la confiance du marché ? Dis-le en commentaire."
beat(t, "Et toi... sans Buffett, Berkshire garde-t-elle la confiance du marché ? Dis-le en commentaire.",
     clip("14"),
     [{"type": "bigtitle", "lines": ["SANS BUFFETT,", "LA CONFIANCE TIENT ?"], "at_word": 2}])

t = "Buffett disait d'avoir peur quand les autres s'emballent. Sur mon Telegram gratuit, on garde cette tête froide : l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Le lien est en bio."
beat(t, "Buffett disait d'avoir peur, quand les autres s'emballent. Sur mon Telegram gratuit, on garde cette tête froide : l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de vingt-deux mille personnes y sont déjà... Le lien est en bio.",
     {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Buffett : ce qui change pour les marchés", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "2 décembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum",
        "hook_formula": "chiffre choc", "cta_angle": "Buffett disait d'avoir peur quand les autres s'emballent : sur mon Telegram on garde la tête froide", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad", "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://www.aljazeera.com/news/2026/12/1/warren-buffett-legendary-us-businessman-passes-away-at-age-96",
                    "https://www.investing.com/news/company-news/legendary-investor-and-former-berkshire-hathaway-ceo-warren-buffett-dies-at-96-5059991",
                    "https://fortune.com/2026/12/01/warren-buffett-dead-obituary/",
                    "https://abcnews.com/US/warren-buffett-legendary-investor-philanthropist-dies-age-96/story?id=138581758",
                    "https://uk.finance.yahoo.com/news/warren-buffett-billionaire-investor-longtime-233332188.html",
                    "https://finance.yahoo.com/markets/stocks/articles/warren-buffett-dies-96-building-233737913.html",
                    "https://finance.yahoo.com/markets/stocks/articles/warren-buffett-dead-96-berkshire-005509928.html",
                    "https://longbridge.com/en/news/307431637",
                    "https://english.news.cn/northamerica/20261202/81d665813b55466b9882d4a16e41c875/c.html"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "chars,", sum(len(b["say"].split()) for b in B), "mots")
