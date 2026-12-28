import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = '/home/claude/kit/episodes/ep129_taux_5pct'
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
def clip(n): return {"clip": f"b{n}.mp4", "ss": SS.get(str(n), 1), "cx": CX.get(str(n), 0.5), "inset": 0}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)

AK = "AktienCheck · 22 déc. 2026"; FM = "FinancialMarkets · 21 déc. 2026"; TE = "Trading Economics · 21 déc. 2026"
QZ = "Quartz · 21 déc. 2026"; HN = "HNGN · 22 déc. 2026"; RT = "The Rio Times · 22 déc. 2026"
FOX = "Fox Business · 6 déc. 2026"; TWA = "The Wealth Advisor · 6 déc. 2026"

t = cur()
beat(two("0", "0b", "vrai"),
 [{"type": "date", "text": "MARDI 22 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 1},
  {"type": "news", "at_word": w(t, "vrai"), "left": "MARCHÉ OBLIGATAIRE US", "right": "21 DÉC. 2026", "tag": "TAUX À 10 ANS",
   "headline": "Le taux américain à 10 ans repasse au-dessus de 5 %", "highlight": "au-dessus de 5 %",
   "sub": AK + " · " + TE}])
t = cur()
beat(scr("1"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "TAUX US À 10 ANS · CLÔTURE LUNDI", "value_from": 4.5, "value_to": 5.02, "decimals": 2, "suffix": " %",
   "color": "red", "pill": "1re CLÔTURE > 5 % DEPUIS LE 8 DÉC.", "desc": AK + " · " + HN}])
t = cur()
beat(scr("2"),
 [{"type": "screen_duo", "a": {"kicker": "DÉBUT 2026", "logo": "USD", "value_to": 4.15, "decimals": 2, "suffix": " %", "color": "gold", "desc": "taux US à 10 ans · " + QZ},
   "b_at_word": w(t, "pire"), "b": {"kicker": "LUNDI 21 DÉC.", "logo": "USD", "value_to": 5.02, "decimals": 2, "suffix": " %", "color": "red", "desc": "pic de l'année : 5,13 % le 23 sept. · " + QZ}}])
t = cur()
beat(clip("3"),
 [{"type": "tickers", "title": "WALL STREET · LUNDI 21 DÉC.", "rows": [
    {"name": "S&P 500 · 7 349 pts", "pct": "+0,7%", "at_word": w(t, "Bourse"), "key": "USD"},
    {"name": "Dow Jones · 49 800 pts", "pct": "+0,5%", "at_word": w(t, "aligne"), "key": "USD"},
    {"name": "Nasdaq · 25 017 pts", "pct": "+0,5%", "at_word": w(t, "hausse"), "key": "NDAQ"}]},
  {"type": "source", "text": "4e hausse d'affilée · " + HN}])
t = cur()
beat(clip("4"),
 [{"type": "bigtitle", "lines": ["LE PRIX DE L'ARGENT", "POUR TOUTE LA PLANÈTE"], "at_word": w(t, "prix")}])
t = cur()
beat(clip("5"),
 [{"type": "ticket", "at_word": 0, "title": "CE QUI DÉPEND DU TAUX À 10 ANS", "subtitle": "la référence mondiale du crédit",
   "rows": [["Crédits", "immobilier, entreprises", "USD"], ["Dettes des États", "coût des emprunts", "USD"], ["Actions", "valeur des sociétés", "NDAQ"]],
   "total": ["Taux plus haut", "tout coûte plus cher"]}])
t = cur()
beat(scr("6"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "CRÉDIT IMMOBILIER US · 30 ANS", "value_from": 6.0, "value_to": 7.32, "decimals": 2, "suffix": " %",
   "color": "red", "pill": "MOYENNE DE LA SEMAINE DERNIÈRE", "desc": "Mortgage Bankers Association · " + FM}])
t = cur()
beat(clip("7"),
 [{"type": "bigtitle", "lines": ["QUI POUSSE", "LES TAUX VERS LE HAUT ?"], "at_word": w(t, "pousse")}])
t = cur()
beat(clip("8"),
 [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(clip("9"),
 [{"type": "news", "at_word": 0, "left": "TRUTH SOCIAL", "right": "20 DÉC. 2026", "tag": "MAISON-BLANCHE",
   "headline": "Trump publie un visuel : baisser les taux de 3 points", "highlight": "3 points",
   "sub": "visuel avec les 7 membres du conseil de la Fed · " + FM}])
t = cur()
beat(clip("10"),
 [{"type": "news", "at_word": 0, "left": "TRUTH SOCIAL", "right": "6 DÉC. 2026", "tag": "CITATION",
   "headline": "« Pas une petite baisse des taux : il nous en faut une géante »", "highlight": "une géante",
   "sub": "traduit de l'anglais · " + FOX + " · " + TWA}])
t = cur()
beat(scr("11"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "FED · TAUX MAX APRÈS LE 9 DÉC.", "value_from": 4.0, "value_to": 4.25, "decimals": 2, "suffix": " %",
   "color": "gold", "pill": "+0,25 POINT · FOURCHETTE 4,00-4,25 %", "desc": RT + " · " + AK}])
t = cur()
beat(scr("12"),
 [{"type": "screen_gauge", "kicker": "HAUSSE DE LA FED LE 27/01 ?", "pill": "83 % SELON LES MARCHÉS", "desc": "mars : 59 % · CME FedWatch · " + AK + " · " + TE}])
t = cur()
beat(scr("13"),
 [{"type": "screen_duo", "a": {"kicker": "OBJECTIF DE LA FED", "logo": "USD", "value_to": 2, "decimals": 0, "suffix": " %", "color": "gold", "desc": "inflation PCE visée"},
   "b_at_word": w(t, "double"), "b": {"kicker": "INFLATION PCE · OCTOBRE", "logo": "USD", "value_to": 3.8, "decimals": 1, "suffix": " %", "color": "red", "desc": TWA}}])
t = cur()
beat(clip("14"),
 [{"type": "stock", "key": "XAU", "name": "Or", "sub": "en 2026 · pire année depuis 2013", "pct": "> −15 %", "up": False, "size": "big", "y": 1440, "at_word": w(t, "or")},
  {"type": "source", "text": "≈ 3 637 $ l'once lundi · " + FM}])
t = cur()
beat(clip("15"),
 [{"type": "ticket", "at_word": 0, "title": "LA SEMAINE À SURVEILLER", "subtitle": "heure de Paris",
   "rows": [["Mardi 22", "adjudication 20 ans · 13 Md$", "USD"], ["Mercredi 23 · 14 h 30", "inflation PCE de novembre", "USD"], ["27 janvier", "réunion de la Fed", "USD"]],
   "total": ["PCE attendue", "3,7 % sur un an"]},
  {"type": "source", "text": AK}])
t = cur()
beat(two("16", "12", "marchés"),
 [{"type": "bigtitle", "lines": ["LA FED…", "OU LES MARCHÉS ?"], "at_word": 1}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Taux à 5 % : ce que la Fed prépare pour janvier", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
   "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
 cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep129_taux_5pct", "date_label": "22 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "headline", "hook_formula": "personne n'en parle",
 "cta_angle": "Les taux ne font jamais la une, et pourtant ils décident de tout", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://aktiencheck.de/en/artikel/us-anleihen-zehnjaehrige-5-02-prozent-20-jahres-auktion-pce",
  "https://www.financialmarkets.com/article/asked-for-cuts-priced-for-hikes-the-10-year-treasury-is-back-above-5-two-days-be",
  "https://tradingeconomics.com/united-states/government-bond-yield/news/611472",
  "https://qz.com/how-the-10-year-treasury-yield-rose-from-4-15-to-back-above-5",
  "https://www.hngn.com/articles/274203/20261222/wall-street-extends-win-streak-10-year-yield-tops-5.htm",
  "https://www.riotimesonline.com/global-economy-briefing-december-22-2026/",
  "https://www.foxbusiness.com/politics/trump-calls-giant-cut-federal-interest-rate-time-essence",
  "https://www.thewealthadvisor.com/article/trump-demands-giant-rate-cut-just-fed-prepares-raise-rates"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
