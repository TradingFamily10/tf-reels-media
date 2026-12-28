import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = '/home/claude/kit/episodes/ep134_treve_chine'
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
YB = "Yahoo Finance · 23 déc. 2026"
AP = "AP via ClickOnDetroit · 23 déc. 2026"
VP = "VistaP Global · 23 déc. 2026"
WS = "24/7 Wall St. via Yahoo · 23 déc. 2026"
TK = "TradingKey · 24 déc. 2026"
ML = "MLQ.ai · 24 déc. 2026"
STL = "STL.News · 23 déc. 2026"
ABC = "ABC News (Australie) · 24 déc. 2026"
t = cur()
beat(two("0", "0b", "Washington"),
 [{"type": "date", "text": "JEUDI 24 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 1},
  {"type": "news", "at_word": w(t, "Washington"), "left": "ÉTATS-UNIS · CHINE", "right": "23 DÉC. 2026", "tag": "GUERRE COMMERCIALE",
   "headline": "Washington et Pékin prolongent leur trêve commerciale de six mois", "highlight": "six mois",
   "sub": "Fin prévue le 10 janvier, repoussée au 10 juillet 2027 · " + AP}])
t = cur()
beat(clip("1"), [{"type": "bigtitle", "lines": ["ET CE N'EST PAS", "LE PLUS FORT"], "at_word": 0}])
t = cur()
beat(two("2", "2b", "Pékin"),
 [{"type": "ticket", "at_word": w(t, "prolongé"), "title": "TRÊVE USA – CHINE", "subtitle": "annonce du 23 déc. 2026",
   "rows": [["Fin 2025", "Accord de Busan, 1 an", "USD"], ["Avant", "Fin au 10 janv. 2027", "USD"], ["Désormais", "Fin au 10 juil. 2027", "USD"]],
   "total": ["Prolongation", "+ 6 mois"]},
  {"type": "source", "text": "Bessent & Greer · " + YB + " · " + AP}])
t = cur()
beat(scr("3"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "DROITS DE DOUANE SUR LA CHINE · JUSQU'À", "value_from": 0, "value_to": 145, "decimals": 0, "suffix": " %",
   "color": "red", "pill": "LE PIC DE LA GUERRE COMMERCIALE · 2025", "desc": AP}])
t = cur()
beat(clip("4"),
 [{"type": "bigtitle", "lines": ["DOUANES BASSES", "TERRES RARES", "QUI CIRCULENT"], "at_word": 0},
  {"type": "source", "text": AP}])
t = cur()
beat(clip("5"),
 [{"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "Nasdaq · mercredi 23 déc.", "pct": "+4,4 %", "up": True, "size": "big", "y": 1440, "at_word": w(t, "Nvidia")},
  {"type": "source", "text": STL + " · " + ABC}])
t = cur()
beat(clip("6"),
 [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(clip("7"),
 [{"type": "news", "at_word": w(t, "Trump"), "left": "MAISON-BLANCHE", "right": "22-23 DÉC. 2026", "tag": "LOI SUR LES PUCES",
   "headline": "Trump n'a pas dit s'il signera la loi qui restreint les puces vendues à la Chine",
   "highlight": "pas dit s'il signera", "sub": "Export Controls Modernization Act · " + YB}])
t = cur()
beat(scr("8"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "VOTE À LA CHAMBRE · 21 DÉC.", "value_from": 0, "value_to": 331, "decimals": 0, "suffix": " – 0",
   "color": "gold", "pill": "TRUMP : « ON VERRA »", "desc": "Sénat : unanimité le 20 déc. · " + WS}])
t = cur()
beat(clip("9"),
 [{"type": "news", "at_word": w(t, "craint"), "left": "WALL STREET JOURNAL", "right": "22 DÉC. 2026", "tag": "CITATION",
   "headline": "« Ça pourrait faire baisser ces actions très fortement » … et causer « une guerre commerciale à grande échelle »",
   "highlight": "très fortement", "sub": "Donald Trump · " + YB + " · " + WS}])
t = cur()
beat(clip("10"),
 [{"type": "tickers", "title": "WALL STREET · 23 DÉC.", "rows": [
    {"name": "Nasdaq", "pct": "+1,14 %", "at_word": w(t, "Nasdaq")},
    {"name": "S&P 500", "pct": "+0,82 %", "at_word": w(t, "prend")},
    {"name": "Dow · 50 106", "pct": "+0,65 %", "at_word": w(t, "Dow")}]},
  {"type": "source", "text": VP + " · " + STL}])
t = cur()
beat(two("11", "11b", "Samsung"),
 [{"type": "tickers", "title": "ASIE · JEUDI MATIN", "rows": [
    {"name": "Kospi", "pct": "+1,06 %", "at_word": w(t, "Séoul")},
    {"name": "Samsung", "pct": "+1,16 %", "at_word": w(t, "Samsung"), "key": "SSU"},
    {"name": "SK hynix", "pct": "+1,19 %", "at_word": w(t, "Hynix"), "key": "SKH"}]},
  {"type": "source", "text": TK + " · Nikkei > +1 % · " + ML}])
t = cur()
beat(clip("12"),
 [{"type": "stock", "key": "BRENT", "name": "Pétrole WTI", "sub": "≈ 81 $ le baril · 23 déc.", "pct": "−3,6 %", "up": False, "size": "big", "y": 1440, "at_word": w(t, "pétrole")},
  {"type": "source", "text": VP + " · " + YB}])
t = cur()
beat(scr("13"),
 [{"type": "screen_duo", "a": {"kicker": "PCE SOUS-JACENT · ATTENDU", "logo": "USD", "value_to": 3.3, "decimals": 1, "suffix": " %", "color": "gold", "desc": "consensus · novembre 2026"},
   "b_at_word": w(t, "grimpe"), "b": {"kicker": "PCE SOUS-JACENT · PUBLIÉ", "logo": "USD", "value_to": 3.4, "decimals": 1, "suffix": " %", "color": "red", "desc": YB + " · " + VP}}])
t = cur()
beat(scr("14"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "HAUSSE DES TAUX DE LA FED EN JANVIER", "value_from": 0, "value_to": 85, "decimals": 0, "suffix": " %",
   "color": "red", "pill": "PROBABILITÉ · CME FEDWATCH", "desc": YB + " (VistaP : ≈ 83 %)"}])
t = cur()
beat(clip("15"),
 [{"type": "ticket", "at_word": 0, "title": "À SURVEILLER", "subtitle": "calendrier",
   "rows": [["24 déc.", "Wall Street ferme plus tôt", "USD"], ["Prochains jours", "Signature ou veto de la loi", "USD"], ["Janvier", "Réunion de la Fed", "USD"]],
   "total": ["Fin de la trêve", "10 juil. 2027"]},
  {"type": "source", "text": WS + " · " + VP}])
t = cur()
beat(two("16", "16b", "sursis"),
 [{"type": "bigtitle", "lines": ["UNE VRAIE TRÊVE…", "OU UN SIMPLE SURSIS ?"], "at_word": w(t, "sursis")}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Trêve USA-Chine : ce qui peut tout faire basculer", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
   "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
 cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep134_treve_chine", "date_label": "24 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "headline", "hook_formula": "compte à rebours",
 "cta_angle": "Une trêve, ça se signe en une nuit et ça se rompt aussi vite", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://finance.yahoo.com/economy/policy/article/us-china-agree-to-extend-trade-truce-for-another-6-months-treasury-sec-bessent-says-215039753.html",
  "https://www.clickondetroit.com/news/politics/2026/12/23/trump-administration-says-the-us-and-china-have-agreed-to-extend-their-trade-truce-for-6-months/",
  "https://finance.yahoo.com/markets/stocks/articles/trump-says-china-chip-bill-133315249.html",
  "https://finance.yahoo.com/markets/stocks/articles/markets-shake-off-higher-expected-210317418.html",
  "https://vistapglobal.com/dow-closes-above-50000-as-year-end-rally-builds-hot-pce-inflation-fails-to-derail-stocks-ant-eprx-hack-nvda-modd-mp-ser-spcx-tsla/",
  "https://www.stl.news/stock-market-closing-report-december-23-2026/",
  "https://www.abc.net.au/news/2026-12-24/asx-markets-business-news-live-updates-thursday-24-december/107534058",
  "https://www.tradingkey.com/analysis/stocks/more/262359865-japan-south-korea-stocks-kospi-nikkei-softbank-skhynix-skhy-samsung-kioxia-ai-nvda-sndk-ant-tradingkey",
  "https://mlq.ai/news/nikkei-opens-09-higher-and-kospi-13-as-us-china-truce-lifts-asia/"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
