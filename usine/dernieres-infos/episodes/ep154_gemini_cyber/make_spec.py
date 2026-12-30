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
INSET = {"7": 0.035}
def clip(n): return {"clip": f"b{n}.mp4", "ss": CX.get(str(n)+"_ss", 1), "cx": CX.get(str(n), 0.5), "inset": INSET.get(str(n), 0)}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)


REU = "Reuters via Yahoo Finance · 30 déc. 2026"
FOOL = "Motley Fool · 29 déc. 2026"
BLEEP = "BleepingComputer · 29 déc. 2026"
ABCN = "ABC News · 30 déc. 2026"
# 0 logowall
t = cur()
beat(scr("0"), [{"type": "date", "text": "MERCREDI 30 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "screen_logos", "kicker": "CYBERSÉCURITÉ · CE MATIN", "value_from": 0, "value_to": 3.8, "decimals": 1, "prefix": "+", "suffix": " %", "color": "green",
   "pill": "FORTINET CE MATIN, APRÈS LE VOL CHEZ GOOGLE", "keys": ["GOOGL", "CRWD", "PANW", "FTNT"],
   "desc": "Alphabet · CrowdStrike · Palo Alto Networks · Fortinet · " + REU}])
# 1
t = cur()
beat(scr("1"), [{"type": "screen_duo", "a": {"kicker": "FORTINET · MAR. 29/12", "logo": "FTNT", "value_to": 2.57, "decimals": 2, "prefix": "+", "suffix": " %", "color": "green", "desc": "clôture 208,01 $ · " + FOOL},
  "b_at_word": w(t, "Palo"), "b": {"kicker": "PALO ALTO · RECORD DE CLÔTURE", "logo": "PANW", "value_to": 507.71, "decimals": 2, "prefix": "", "suffix": " $", "color": "gold", "desc": "+1,52 % le 29/12 · TradingKey · 30 déc. 2026"}}])
# 2
t = cur()
beat(clip("2"), [{"type": "bigtitle", "lines": ["ET CE N'EST", "PAS LE PIRE"], "at_word": 0},
  {"type": "stock", "key": "CRWD", "name": "CrowdStrike", "sub": "avant-Bourse · mer. 30/12", "pct": "+3,7 %", "up": True, "y": 1320, "at_word": w(t, "CrowdStrike")},
  {"type": "stock", "key": "PANW", "name": "Palo Alto Networks", "sub": "avant-Bourse · " + REU, "pct": "+3,7 %", "up": True, "y": 1540, "at_word": w(t, "Palo")}])
# 3
t = cur()
beat(clip("3"), [{"type": "stock", "key": "GOOGL", "name": "Alphabet", "sub": "maison mère de Google · mar. 29/12", "pct": "−1,6 %", "up": False, "size": "big", "y": 1440, "at_word": w(t, "Alphabet")},
  {"type": "source", "text": "plus forte baisse du Dow Jones mardi · The Reader · 30 déc. 2026"}])
# 4
t = cur()
beat(two("4", "4b", "pirate"), [{"type": "bigtitle", "lines": ["24 ET 25", "DÉCEMBRE"], "at_word": w(t, "24")},
  {"type": "source", "text": "environnement de test cloud hébergeant les modèles Gemini · " + BLEEP}])
# 5
t = cur()
beat(clip("5"), [{"type": "news", "at_word": w(t, "faille"), "left": "GOOGLE", "right": "29 DÉC. 2026", "tag": "INTRUSION",
   "headline": "Le pirate a exploité une faille liée aux identifiants d'un employé", "highlight": "identifiants d'un employé", "sub": BLEEP}])
# 6
t = cur()
beat(two("6", "6b", "Gemini"), [{"type": "bigtitle", "lines": ["GEMINI 4 HYDROGEN", "GEMINI 4 CARBON"], "at_word": w(t, "Gemini")},
  {"type": "stock", "key": "GOOGL", "name": "Google", "sub": "code de 2 modèles d'IA volé", "y": 1500, "at_word": w(t, "modèles")}])
# 7
t = cur()
beat(clip("7"), [{"type": "bigtitle", "lines": ["POURQUOI LES AUTRES", "EN PROFITENT ?"], "at_word": w(t, "pourquoi")}])
# 8 CTA court
t = cur()
beat(clip("8"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 9
t = cur()
beat(clip("9"), [{"type": "bigtitle", "lines": ["SI GOOGLE TOMBE…", "TOUT LE MONDE PEUT"], "at_word": w(t, "si")}])
# 10
t = cur()
beat(clip("10"), [{"type": "news", "at_word": w(t, "premier"), "left": "IA", "right": "30 DÉC. 2026", "tag": "UNE PREMIÈRE ?",
   "headline": "Peut-être le premier vol de code connu chez un grand laboratoire d'IA", "highlight": "premier vol de code", "sub": "Isaac Evans (Semgrep) · " + ABCN}])
# 11
t = cur()
beat(scr("11"), [{"type": "screen_counter", "logo": "FTNT", "kicker": "FORTINET · DÉCEMBRE 2026", "value_from": 0, "value_to": 44, "decimals": 0,
   "prefix": "+", "suffix": " %", "color": "green", "pill": "SUR LE SEUL MOIS DE DÉCEMBRE", "desc": "environ +44 % au 29 déc. · " + FOOL}])
# 12
t = cur()
beat(clip("12"), [{"type": "news", "at_word": w(t, "assure"), "left": "GOOGLE", "right": "29 DÉC. 2026", "tag": "DÉCLARATION",
   "headline": "« Aucun accès non autorisé aux données des clients, des utilisateurs ou d'entraînement »", "highlight": "Aucun accès", "sub": ABCN}])
# 13
t = cur()
beat(clip("13"), [{"type": "bigtitle", "lines": ["CARBON :", "EXPERT EN CYBER"], "at_word": w(t, "Carbon")}])
# 14
t = cur()
beat(clip("14"), [{"type": "bigtitle", "lines": ["GARDÉ LOIN", "DU PUBLIC"], "at_word": w(t, "loin")},
  {"type": "source", "text": "Carbon, lancé fin octobre, non diffusé au public pour raisons de sécurité · " + ABCN}])
# 15
t = cur()
beat(clip("15"), [{"type": "news", "at_word": w(t, "FBI"), "left": "WASHINGTON", "right": "30 DÉC. 2026", "tag": "ENQUÊTE",
   "headline": "Le FBI enquête, Alphabet déclare l'incident à la SEC", "highlight": "Le FBI enquête", "sub": "Financial Times via " + ABCN}])
# 16
t = cur()
beat(scr("16"), [{"type": "date", "text": "CE SOIR 20 H (PARIS) · MINUTES DE LA FED", "until_beat": 0},
  {"type": "screen_counter", "logo": "USD", "kicker": "HAUSSE DES TAUX EN JANVIER ?", "value_from": 0, "value_to": 85, "decimals": 0,
   "prefix": "", "suffix": " %", "color": "gold", "pill": "PROBABILITÉ SELON LE MARCHÉ", "desc": "CME FedWatch · " + REU}])
# 17
t = cur()
beat(clip("17"), [{"type": "bigtitle", "lines": ["ALLIÉE DES HACKERS…", "OU LEUR CIBLE ?"], "at_word": 0}])
# 18 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Vol de code chez Google : pourquoi la cybersécurité grimpe",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
 cta="long", endcard={"duration": 1.2, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
B = [b for i, b in enumerate(B) if i not in {3, 10, 12}]
spec = {"id": "ep154_gemini_cyber", "date_label": "30 décembre 2026", "brand": "Invest Family Fr", "hook_type": "logowall",
 "hook_formula": "le jour où", "cta_angle": "La prochaine secousse, tu veux la subir ou la voir venir ?", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://finance.yahoo.com/markets/stocks/articles/wall-st-futures-subdued-ai-111502396.html",
  "https://www.fool.com/investing/2026/12/29/why-fortinet-stock-is-up-today/",
  "https://thereader.ai/news/market/google-gemini-breach-sends-cybersecurity-stocks-higher-6b347bf8f296fb12e3f0375d",
  "https://tradingkey.com/analysis/stocks/us-stocks/262365132-palo-alto-stock-forecast-panw-514-31-fibonacci-resistance-gemini-breach-record-close-119-times-earnings-468-42-support-december-30-2026-tradingkey",
  "https://www.bleepingcomputer.com/news/security/google-confirms-hackers-stole-gemini-4-ai-model-code-in-breach/",
  "https://thehackernews.com/2026/12/google-confirms-hackers-stole-gemini-4.html",
  "https://www.abc.net.au/news/2026-12-30/google-gemini-hack-stolen-code/107544416",
  "https://premarketdaily.com/2026/12/30/benchmark-treasury-yield-above-5-sets-the-bar-for-stocks-before-fed-minutes/"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
