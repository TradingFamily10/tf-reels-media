import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = os.path.dirname(os.path.abspath(__file__))
exec(open(f'{D}/beats_text.py').read())
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = {"0": 0.3, "9": 0.28, "13": 0.55, "16": 0.55}
def clip(n): return {"clip": f"b{n}.mp4", "ss": 1, "cx": CX.get(str(n), 0.5), "inset": 0}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
BZ = "Benzinga · 24 déc. 2026"
PO = "Political.org · 23 déc. 2026"
UH = "Unbiased Headlines · 23 déc. 2026"
IF = "InstaForex · 24 déc. 2026"
SN = "StockNow · 24 déc. 2026"
WS = "24/7 Wall St. · 13 nov. 2026"
# 0 hook question
t = cur()
beat(two("0", "0b", "Signé"),
 [{"type": "date", "text": "JEUDI 24 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "bigtitle", "lines": ["LE VRAI DANGER…", "C'EST LA FED ?"], "at_word": 0},
  {"type": "stock", "key": "USD", "name": "Taux de la Fed", "sub": "9 déc. 2026 · 2e hausse de l'année", "pct": "+0,25 pt", "up": True, "y": 1500, "at_word": w(t, "Signé")},
  ])
# 1
t = cur()
beat(clip(1), [{"type": "news", "at_word": w(t, "prolongation"), "left": "ÉTATS-UNIS / CHINE", "right": "23 DÉC. 2026",
   "tag": "TRÊVE COMMERCIALE", "headline": "La trêve USA-Chine prolongée de six mois, jusqu'au 10 juillet 2027",
   "highlight": "prolongée de six mois", "sub": f"Annonce de Scott Bessent et Jamieson Greer · {BZ}"}])
# 2
t = cur()
beat(clip(2), [{"type": "news", "at_word": 0, "left": "TRUTH SOCIAL", "right": "23 DÉC. 2026",
   "tag": "LE MESSAGE DE TRUMP", "headline": "« Le plus gros problème, ce n'est pas la Chine, c'est la Fed et ses hausses de taux ridicules »",
   "highlight": "hausses de taux ridicules", "sub": f"Traduction du message original en anglais · {PO}"}])
# 3
t = cur()
beat(clip(3), [{"type": "bigtitle", "lines": ["LES TAUX LES PLUS", "BAS DU MONDE"], "at_word": w(t, "taux")},
  {"type": "source", "text": f"Truth Social · 23 déc. 2026 · {BZ}"}])
# 4
t = cur()
beat(clip(4), [{"type": "ticket", "at_word": w(t, "deux"), "title": "LA FED, EN 2026", "subtitle": "taux directeur américain",
   "rows": [["16 sept.", "+0,25 pt → 3,75 – 4 %", "USD"], ["9 déc.", "+0,25 pt → 4 – 4,25 %", "USD"]],
   "total": ["Hausses en 2026", "2"]},
  {"type": "source", "text": f"{PO} · {UH}"}])
# 5
t = cur()
beat(scr(5), [{"type": "screen_duo",
   "a": {"kicker": "VOTE DU 9 DÉCEMBRE", "logo": "USD", "value_to": 12, "decimals": 0, "suffix": " voix", "color": "red", "desc": "pour la hausse · " + UH},
   "b_at_word": w(t, "contre"),
   "b": {"kicker": "CONTRE", "logo": "USD", "value_to": 0, "decimals": 0, "suffix": " voix", "color": "gold", "desc": "vote unanime · " + BZ}}])
# 6
t = cur()
beat(clip(6), [{"type": "bigtitle", "lines": ["POURQUOI LA FED", "TIENT TÊTE ?"], "at_word": 1}])
# 7 CTA court
t = cur()
beat(clip(7), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 8
t = cur()
beat(scr(8), [{"type": "screen_counter", "logo": "USD", "kicker": "INFLATION AMÉRICAINE · NOVEMBRE", "value_from": 0, "value_to": 3.8, "decimals": 1,
   "suffix": " %", "color": "red", "pill": "SUR UN AN · INDICE PCE", "desc": f"objectif de la Fed : 2 % · {BZ}"}])
# 9
t = cur()
beat(clip(9), [{"type": "news", "at_word": 0, "left": "INFLATION US", "right": "NOVEMBRE 2026",
   "tag": "HORS ÉNERGIE ET ALIMENTATION", "headline": "L'inflation sous-jacente à 3,4 % sur un an, au plus haut depuis trois ans",
   "highlight": "plus haut depuis trois ans", "sub": f"Indice PCE · Charlie Bilello · {PO} · {BZ}"}])
# 10
t = cur()
beat(scr(10), [{"type": "screen_counter", "logo": "USD", "kicker": "AU-DESSUS DE L'OBJECTIF DE 2 %", "value_from": 0, "value_to": 69, "decimals": 0,
   "suffix": " mois", "color": "gold", "pill": "D'AFFILÉE", "desc": f"selon Charlie Bilello · {PO}"}])
# 11
t = cur()
beat(scr(11), [{"type": "screen_counter", "logo": "USD", "kicker": "TAUX AMÉRICAIN À 10 ANS", "value_from": 4.5, "value_to": 5.03, "decimals": 2,
   "suffix": " %", "color": "red", "pill": "AU-DESSUS DE 5 %", "desc": f"mercredi 23 déc. · {BZ}"}])
# 12
t = cur()
beat(scr(12), [{"type": "screen_counter", "logo": "USD", "kicker": "DETTE US · MILLIARDS $", "value_from": 39000, "value_to": 40870, "decimals": 0,
   "suffix": "", "color": "red", "pill": "AU 21 DÉCEMBRE 2026", "desc": BZ}])
# 13
t = cur()
beat(clip(13), [{"type": "ticket", "at_word": 0, "title": "LA FACTURE DES INTÉRÊTS", "subtitle": "exercice ouvert le 1er octobre",
   "rows": [["Oct. – nov. 2026", "245 Md$ d'intérêts", "USD"], ["Part des dépenses", "19 %", "USD"]],
   "total": ["Soit", "≈ 1 $ sur 5"]},
  {"type": "source", "text": BZ}])
# 14
t = cur()
beat(clip(14), [{"type": "tickers", "title": "MERCREDI 23 DÉC. · REFUGES", "rows": [
   {"name": "Or (ETF GLD)", "pct": "+0,80 %", "at_word": w(t, "or"), "key": "XAU"},
   {"name": "Dollar index", "pct": "≈ 106,2", "up": True, "at_word": w(t, "dollar"), "key": "USD"}]},
  {"type": "source", "text": f"dollar proche de ses plus hauts depuis 2 ans · {BZ} · {IF}"}])
# 15
t = cur()
beat(scr(15), [{"type": "screen_gauge", "kicker": "HAUSSE DE LA FED LE 27/01 ?", "pill": "85 % SELON POLYMARKET",
   "desc": f"réunion des 26 et 27 janvier 2027 · {UH} · {WS}"}])
# 16
t = cur()
beat(clip(16), [{"type": "bigtitle", "lines": ["LA FED VA PLIER…", "OU TENIR TÊTE ?"], "at_word": 1}])
# 17 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Trump contre la Fed : ce que ça change pour tes taux",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
   cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
spec = {"id": "ep136_trump_fed_dette", "date_label": "24 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "question", "hook_formula": "coupable inattendu",
 "cta_angle": "Quand un président attaque sa banque centrale, ce sont tes taux et ton épargne qui tremblent",
 "cta_type": "notif_scroll", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.benzinga.com/news/politics/26/12/64425358/trump-turns-on-the-fed-again-says-us-should-have-lowest-interest-rates-in-the-world-biggest-problem-we-have-isnt-china-its-the-fed",
  "https://political.org/2026/12/23/trump-calls-the-fed-the-biggest-problem-blaming-rate-hikes-for-debt-and-costs/",
  "https://unbiasedheadlines.com/article/trump-says-the-fed-not-china-is-the-countrys-biggest-problem-after-12-0-vote",
  "https://www.instaforex.com/forex_analysis/468037",
  "https://stocknow.ai/en/breaking-news/z9je1tnmcb90slgppew429h0/daily-us-opening-news-24th-december-2026",
  "https://247wallst.com/investing/2026/11/13/kevin-warshs-fed-will-vote-on-rates-only-7-times-in-2027/"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
