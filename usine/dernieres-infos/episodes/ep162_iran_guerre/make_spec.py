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
CX = json.load(open(f'{D}/cx.json'))
def clip(n): return {"clip": f"b{n}.mp4", "ss": CX.get(str(n)+"_ss", 1), "cx": CX.get(str(n), 0.5), "inset": 0}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)

NAT = "The National · 2 janv. 2027"
SED = "Seoul Economic Daily · 2 janv. 2027"
NAC = "Nacionale (Reuters, NBC) · 1er janv. 2027"
MEF = "Middle East Forum · 1er janv. 2027"
TLD = "Bitcoin Magazine via TLDR · 2 janv. 2027"
# 0 hook logowall
beat(scr("0"), [
    {"type": "date", "text": "SAMEDI 2 JANVIER 2027 · DERNIÈRES INFOS", "until_beat": 0},
    {"type": "screen_logos", "kicker": "AVANT LA RÉOUVERTURE DE LA BOURSE", "value_from": 0, "value_to": 48, "decimals": 0,
     "prefix": "< ", "suffix": " h", "color": "gold", "pill": "GUERRE RELANCÉE CONTRE L'IRAN", "keys": ["IRN", "BRENT", "BTC", "USD"],
     "desc": "Paris lun. 4 janv. 9 h · " + NAC}])
# 1 news 12 villes
t = cur()
beat(two("1", "1b", "explosions"), [{"type": "news", "at_word": w(t, "explosions"), "left": "IRAN · FRAPPES US-ISRAËL", "right": "1-2/01",
    "tag": "GUERRE", "headline": "Explosions signalées dans 12 villes iraniennes, dont Téhéran et Machhad", "highlight": "12 villes",
    "sub": MEF + " · Ouest-France 2 janv."}])
# 2 riposte
t = cur()
beat(clip("2b"), [{"type": "bigtitle", "lines": ["MISSILES VERS ISRAËL,", "RIYAD ET LE KOWEÏT"], "at_word": w(t, "missiles")},
    {"type": "source", "text": "5 missiles interceptés selon l'armée saoudienne · " + NAC}])
# 3 relance
t = cur()
beat(clip("3"), [{"type": "bigtitle", "lines": ["LE PÉTROLE AVAIT", "DÉJÀ FLAMBÉ"], "at_word": w(t, "pétrole")}])
# 4 Brent +7 %
t = cur()
beat(clip("4"), [{"type": "stock", "key": "BRENT", "name": "Brent · 90,33 $", "sub": "clôture jeu. 31 déc. 2026 · contrat de mars",
    "pct": "+7,1 %", "up": True, "size": "big", "y": 1480, "at_word": w(t, "Brent")},
    {"type": "source", "text": "ICE Londres · " + SED + " · " + NAT}])
# 5 +48 %
beat(scr("5"), [{"type": "screen_counter", "logo": "BRENT", "kicker": "LE BRENT SUR 2026", "value_from": 0, "value_to": 48, "decimals": 0,
    "prefix": "+", "suffix": " %", "color": "green", "pill": "PLUS FORTE HAUSSE DEPUIS 2021", "desc": NAT + " · Reuters"}])
# 6 boucle
t = cur()
beat(clip("6"), [{"type": "bigtitle", "lines": ["JUSQU'OÙ", "PEUT-IL MONTER ?"], "at_word": w(t, "jusqu")}])
# 7 CTA court
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": len(tokens(t)) - 1}], cta="short")
# 8 week-end +10 %
beat(scr("8"), [{"type": "screen_counter", "logo": "BRENT", "kicker": "BRUT AMÉRICAIN · COTATION DU WEEK-END", "value_from": 0, "value_to": 10, "decimals": 0,
    "prefix": "≈ +", "suffix": " %", "color": "green", "pill": "AVANT LA RÉOUVERTURE DE DIMANCHE SOIR", "desc": "indicateur coté le week-end · NBC News via Nacionale · 1er janv. 2027"}])
# 9 bitcoin
t = cur()
beat(clip("9"), [{"type": "stock", "key": "BTC", "name": "Bitcoin · < 47 000 $", "sub": "1er janv. 2027 · ≈ 49 600 $ plus tôt dans la journée",
    "pct": "≈ −5 %", "up": False, "size": "big", "y": 1480, "at_word": w(t, "bitcoin")},
    {"type": "source", "text": TLD}])
# 10 Ormuz
t = cur()
beat(clip("10"), [{"type": "news", "at_word": w(t, "Ormuz"), "left": "DÉTROIT D'ORMUZ", "right": "1/01",
    "tag": "SELON TÉHÉRAN", "headline": "Deux pétroliers en feu après avoir heurté des mines", "highlight": "en feu",
    "sub": "marine iranienne · non confirmé · " + MEF}])
# 11 duo Ormuz
t = cur()
beat(scr("11"), [{"type": "screen_duo",
  "a": {"kicker": "ORMUZ · AVANT LA GUERRE", "value_to": 17.1, "decimals": 1, "prefix": "", "suffix": " Mb/j", "color": "gold", "desc": "millions de barils par jour"},
  "b_at_word": w(t, "deux"),
  "b": {"kicker": "ORMUZ · 7 JOURS AU 29 DÉC.", "value_to": 10.9, "decimals": 1, "prefix": "", "suffix": " Mb/j", "color": "red", "desc": "Kpler via " + NAT}}])
# 12 réserves
beat(scr("12"), [{"type": "screen_counter", "logo": "BRENT", "kicker": "BARILS PUISÉS DANS LES STOCKS MONDIAUX", "value_from": 0, "value_to": 1, "decimals": 0,
    "prefix": "", "suffix": " milliard", "color": "red", "pill": "DEPUIS LE DÉBUT DE LA GUERRE", "desc": "ministre émirien S. Al Jaber, nov. 2026 · " + SED}])
# 13 scénarios
t = cur()
beat(clip("13"), [{"type": "tickers", "title": "BRENT : LES SCÉNARIOS", "rows": [
    {"name": "Clôture du 31/12", "key": "BRENT", "pct": "90 $", "at_word": 0, "up": True},
    {"name": "Prochains jours", "key": "BRENT", "pct": "≈ 95 $", "at_word": w(t, "approcher"), "up": True},
    {"name": "Si la riposte s'étend", "key": "BRENT", "pct": "100 $ ?", "at_word": w(t, "Au-delà"), "up": True}]},
    {"type": "source", "text": "U. Shokri (George Mason Univ.) · " + NAT}])
# 14 dimanche + Congrès
t = cur()
beat(two("14", "14b", "démocrates"), [{"type": "bigtitle", "lines": ["DIMANCHE SOIR :", "LE PÉTROLE ROUVRE"], "at_word": 0},
    {"type": "source", "text": "nouveau Congrès le 3 janv. · " + TLD + " · " + NAC}])
# 15 question
beat(clip("15"), [{"type": "bigtitle", "lines": ["COUP DE CHAUD", "OU BARIL À 100 $ ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Iran : ce qui attend le pétrole à la réouverture",
    "imgs": ["tg_1eaa56f0.jpg", "tg_4b2fa9a8.jpg", "tg_3435c02c_top.jpg"], "subs": 22760, "subs_at_word": w(t, "22"),
    "bio_at_word": len(tokens(t)) - 1, "button": "ACCÈS GRATUIT"}], cta="long",
    endcard={"duration": 1.2, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": "ep162_iran_guerre", "date_label": "2 janvier 2027", "brand": "Invest Family Fr", "hook_type": "logowall",
  "hook_formula": "compte à rebours", "cta_angle": "Lundi beaucoup découvriront les cours au réveil : nos abonnés auront déjà l'actu décortiquée",
  "cta_type": "notif_scroll", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
  "sources": ["https://www.thenationalnews.com/business/energy/2027/01/02/oil-prices-expected-to-surge-further-after-latest-strikes-on-iran/",
              "https://en.sedaily.com/world/2027/01/02/oil-nears-100-as-us-israel-strike-iran-straining-energy",
              "https://www.nacionale.com/en/articles/will-gas-prices-go-up-after-new-iran-strikes-january-2027-oil-90-markets-reopen-sunday",
              "https://www.meforum.org/mef-reports/flash-brief-u-s-and-israeli-strikes-on-iran-january-1-2027",
              "https://tldrdailynews.com/news/business/geopolitics-and-markets/us-and-israel-launch-new-strikes-on-iran-driving-oil-higher-and-bitcoin-lower-ne4czahjwe",
              "https://www.ouest-france.fr/monde/iran/video-guerre-en-iran-les-etats-unis-et-israel-ont-frappe-le-pays-durant-la-nuit-de-nombreuses-explosions-dans-le-pays-05081350-74ee-4513-b572-028188774833"],
  "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
