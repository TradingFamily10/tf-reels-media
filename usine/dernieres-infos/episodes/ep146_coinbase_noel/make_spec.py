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
CX = json.load(open(f'{D}/cx.json')) if os.path.exists(f'{D}/cx.json') else {}
def clip(n): return {"clip": f"b{n}.mp4", "ss": CX.get(str(n)+"_ss", 1), "cx": CX.get(str(n), 0.5), "inset": 0}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)

TB = "The Block · 26 déc. 2026"
YF = "Investing.com via Yahoo Finance · 26 déc. 2026"
PY = "PYMNTS · 27 déc. 2026"
NA = "Nacionale · 27 déc. 2026"
CT = "CryptoTicker · CoinGecko · 26 déc. 2026"
# 0 hook headline
t = cur()
beat(two("0", "0b", "Noël"),
 [{"type": "date", "text": "LUNDI 28 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "news", "at_word": 0, "left": "COINBASE · CRYPTO", "right": "25 DÉC. 2026", "tag": "PIRATAGE",
   "headline": "Plus de 86 millions de dollars pris à Coinbase le matin de Noël",
   "highlight": "86 millions de dollars", "sub": "estimation des analystes de la blockchain · " + TB},
  {"type": "stock", "key": "COIN", "name": "Coinbase", "sub": "piratée le 25 décembre", "y": 1500, "at_word": w(t, "Coinbase")}])
# 1 bug
t = cur()
beat(clip("1"), [{"type": "bigtitle", "lines": ["UN SIMPLE BUG", "DANS LES DÉPÔTS"], "at_word": w(t, "bug")},
  {"type": "source", "text": "Jeff Lunglhofer, directeur de la sécurité de Coinbase, sur X · " + YF}])
# 2 > bénéfice d'exploitation
t = cur()
beat(scr("2"), [{"type": "screen_duo", "a": {"kicker": "PRIS LE 25 DÉC.", "logo": "COIN", "value_to": 86, "decimals": 0, "prefix": "", "suffix": " M$", "color": "red",
   "desc": "estimation · " + TB}, "b_at_word": w(t, "bénéfice"),
   "b": {"kicker": "BÉNÉFICE D'EXPLOITATION T3", "value_to": 61.7, "decimals": 1, "prefix": "", "suffix": " M$", "color": "gold", "desc": "Coinbase, 3e trimestre 2026 · " + TB}}])
# 3 43 portefeuilles
t = cur()
beat(scr("3"), [{"type": "screen_logos", "kicker": "PORTEFEUILLES UTILISÉS", "value_from": 0, "value_to": 43, "decimals": 0, "suffix": "", "color": "gold",
   "pill": "81,4 M$ EN USDC + 5 M$ EN BITCOIN (cbBTC)", "keys": ["USDC", "BTC", "COIN"], "desc": "Ethereum · Base · Arbitrum · Optimism · " + TB}])
# 4 99 %
t = cur()
beat(scr("4"), [{"type": "screen_counter", "kicker": "À CHAQUE RETRAIT", "value_from": 0, "value_to": 99, "decimals": 0,
   "prefix": "", "suffix": " %", "color": "red", "pill": "DU SOLDE VIDÉ, ENCORE ET ENCORE", "desc": "schéma relevé sur les 43 portefeuilles · " + TB}])
# 5 petite somme
t = cur()
beat(clip("5"), [{"type": "news", "at_word": w(t, "parle"), "left": "COINBASE", "right": "25 DÉC. 2026", "tag": "RÉPONSE OFFICIELLE",
   "headline": "« Une petite somme de notre trésorerie » : aucun impact sur les fonds des clients",
   "highlight": "petite somme", "sub": "le bug est corrigé, Coinbase veut récupérer les fonds · " + PY}])
# 6 boucle
t = cur()
beat(clip("6"), [{"type": "bigtitle", "lines": ["« PETITE SOMME » ?", "PAS SI SIMPLE"], "at_word": w(t, "petite")}])
# 7 CTA court
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 8 retraits tests
t = cur()
beat(scr("8"), [{"type": "screen_duo", "a": {"kicker": "20 DÉCEMBRE", "value_to": 150000, "decimals": 0, "prefix": "", "suffix": " $", "color": "red",
   "desc": "retrait d'un portefeuille du vol · enquêteur r00k via " + TB}, "b_at_word": w(t, "23"),
   "b": {"kicker": "23 DÉCEMBRE", "value_to": 400000, "decimals": 0, "prefix": "", "suffix": " $", "color": "red", "desc": "avant le vol de Noël · " + TB}}])
# 9 contrat COIN
t = cur()
beat(clip("9"), [{"type": "stock", "key": "COIN", "name": "Coinbase · environ −5 %", "sub": "contrat perpétuel sur Hyperliquid, après le piratage", "size": "big", "y": 560, "at_word": w(t, "Coinbase")},
  {"type": "stock", "key": "BTC", "name": "Bitcoin · environ −2 %", "sub": "sur la même période", "y": 1500, "at_word": w(t, "Deux")},
  {"type": "source", "text": "Wall Street fermée le 25 déc. · " + TB}])
# 10 Chainalysis
t = cur()
beat(scr("10"), [{"type": "screen_counter", "kicker": "VOLÉS EN 2026, PRÈS DE", "value_from": 0, "value_to": 9, "decimals": 0,
   "prefix": "", "suffix": " Md$", "color": "red", "pill": "PLUS DU TRIPLE DE 2025", "desc": "Chainalysis via " + TB}])
# 11 Binance
t = cur()
beat(clip("11"), [{"type": "news", "at_word": w(t, "Binance"), "left": "CRYPTO", "right": "OCT. 2026", "tag": "RECORD",
   "headline": "Binance : environ 6,3 milliards de dollars volés, le plus gros vol de l'histoire",
   "highlight": "6,3 milliards de dollars", "sub": "le FBI accuse des pirates nord-coréens, Pyongyang dément · " + PY}])
# 12 bitcoin < 50k
t = cur()
beat(clip("12"), [{"type": "stock", "key": "BTC", "name": "Bitcoin · 49 278 $", "sub": "26 déc. 2026 · indice de la peur : 15/100", "size": "big", "y": 1500, "at_word": w(t, "marché")},
  {"type": "source", "text": CT}])
# 13 Wall Street 15h30
t = cur()
beat(clip("13"), [
  {"type": "bigtitle", "lines": ["15 H 30 :", "WALL STREET ROUVRE"], "at_word": w(t, "15")},
  {"type": "stock", "key": "COIN", "name": "Coinbase · 101,72 $", "sub": "dernière clôture, jeu. 24 déc. (+3,6 %)", "y": 1500, "at_word": w(t, "Wall")},
  {"type": "source", "text": "Nacionale · The Block · 27 déc. 2026"}])
# 14 question
t = cur()
beat(clip("14"), [{"type": "bigtitle", "lines": ["SIMPLE ACCROC…", "OU FISSURE ?"], "at_word": 0}])
# 15 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Coinbase : ce que le piratage de Noël change pour la crypto",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
   cta="long", endcard={"duration": 1.2, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
spec = {"id": "ep146_coinbase_noel", "date_label": "28 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "headline", "hook_formula": "chiffre choc",
 "cta_angle": "Ce genre d'info, je la décortique avant qu'elle fasse la une",
 "cta_type": "notif_une", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.theblock.co/news/business/2026-12-26-coinbase-loses-86-million-more-than-last-quarters-operating-income-to-christmas-day-hack-onchain-data-457852",
  "https://finance.yahoo.com/markets/crypto/articles/coinbase-hit-christmas-day-hack-225126772.html",
  "https://www.pymnts.com/cybersecurity/2026/coinbase-latest-crypto-exchange-targeted-by-hackers/",
  "https://www.nacionale.com/en/articles/coinbase-exploit-what-happens-next-coin-stock-sec-filing-recovery",
  "https://shattered.io/coinbase-christmas-hack-800m-rumour-86m-flagged-corporate-cash-dec-27/",
  "https://cryptoticker.io/en/crypto-market-december-26-2026/"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
