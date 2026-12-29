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

CN = "CNBC TV18 via TradingView · 29 déc. 2026"
SH = "Sweden Herald · 29 déc. 2026"
KC = "Bloomberg via KuCoin · 29 déc. 2026"
BB = "Korea Exchange via Bloomingbit · 11 déc. 2026"
IL = "investingLive · 28 déc. 2026"
BO = "Agenda Boursorama · 28 déc. 2026"
# 0 hook logowall
t = cur()
beat(scr("0"), [{"type": "date", "text": "MARDI 29 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "screen_logos", "kicker": "KOSPI · SÉOUL", "value_from": 0, "value_to": 46, "decimals": 0, "prefix": "−", "suffix": " %", "color": "red",
   "pill": "DU 19 JUIN AU 11 DÉCEMBRE 2026", "keys": ["SSU", "SKH", "JPM", "GS", "C"], "desc": "Samsung · SK hynix · JPMorgan · Goldman Sachs · Citi · " + BB}])
# 1
t = cur()
beat(two("1", "1b", "118"), [{"type": "stock", "key": "KRW", "name": "Kospi (Séoul)", "sub": "9 385 pts le 19 juin · record", "pct": "+118 %", "up": True, "size": "big", "y": 1500, "at_word": w(t, "Kospi")},
  {"type": "source", "text": "depuis le 2 janv. (4 310 pts) · " + BB}])
# 2
t = cur()
beat(scr("2"), [{"type": "screen_counter", "logo": "KRW", "kicker": "KOSPI · 11 DÉCEMBRE 2026", "value_from": 9385, "value_to": 5064, "decimals": 0,
   "prefix": "", "suffix": " pts", "color": "red", "pill": "PRESQUE LA MOITIÉ EFFACÉE", "desc": "clôture du 11 déc. · " + BB}])
# 3
t = cur()
beat(clip("3"), [{"type": "tickers", "title": "DEPUIS JUIN · AU MOINS", "rows": [
   {"name": "Samsung", "pct": "−50 %", "at_word": w(t, "Samsung"), "up": False, "key": "SSU"},
   {"name": "SK hynix", "pct": "−50 %", "at_word": w(t, "hynix"), "up": False, "key": "SKH"}]},
  {"type": "source", "text": KC}])
# 4
t = cur()
beat(scr("4"), [{"type": "screen_duo",
   "a": {"kicker": "SAMSUNG · 2026", "logo": "SSU", "value_to": 49, "decimals": 0, "prefix": "+", "suffix": " %", "color": "green", "desc": "au moins · " + KC},
   "b_at_word": w(t, "deux"),
   "b": {"kicker": "SK HYNIX · 2026", "logo": "SKH", "value_to": 49, "decimals": 0, "prefix": "+", "suffix": " %", "color": "green", "desc": "au moins · " + KC}}])
# 5
t = cur()
beat(clip("5"), [{"type": "bigtitle", "lines": ["QUI A FAIT", "TOMBER SÉOUL ?"], "at_word": 0}])
# 6 CTA court
t = cur()
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 7
t = cur()
beat(clip("7"), [{"type": "news", "at_word": w(t, "coupable"), "left": "BOURSE DE SÉOUL", "right": "DÉC. 2026", "tag": "I.A.",
   "headline": "Les doutes sur la rentabilité des investissements dans l'IA pèsent sur le Kospi", "highlight": "rentabilité", "sub": BB}])
# 8
t = cur()
beat(clip("8"), [{"type": "news", "at_word": w(t, "restrictions"), "left": "PUCES", "right": "29 DÉC. 2026", "tag": "WASHINGTON",
   "headline": "Les restrictions américaines sur les puces vers la Chine assombrissent les perspectives", "highlight": "restrictions", "sub": CN}])
# 9
t = cur()
beat(scr("9"), [{"type": "screen_duo",
   "a": {"kicker": "JPMORGAN · AVANT", "logo": "JPM", "value_to": 12500, "decimals": 0, "prefix": "", "suffix": " pts", "color": "gold", "desc": "objectif du Kospi"},
   "b_at_word": w(t, "points"),
   "b": {"kicker": "DEPUIS LE 8 DÉC.", "logo": "JPM", "value_to": 7200, "decimals": 0, "prefix": "", "suffix": " pts", "color": "red", "desc": "−42 % · " + BB}}])
# 10
t = cur()
beat(clip("10"), [{"type": "tickers", "title": "OBJECTIF KOSPI 2027 (POINTS)", "rows": [
   {"name": "Goldman Sachs", "pct": "7 500", "at_word": w(t, "Goldman"), "up": False, "key": "GS"},
   {"name": "Citi", "pct": "7 500", "at_word": w(t, "Citi"), "up": False, "key": "C"}]},
  {"type": "source", "text": BB}])
# 11
t = cur()
beat(clip("11"), [{"type": "stock", "key": "KRW", "name": "Kospi (Séoul)", "sub": "mardi 29 déc. · séance du matin", "pct": "+1,5 %", "up": True, "size": "big", "y": 1500, "at_word": w(t, "Kospi")},
  {"type": "source", "text": CN + " · " + SH}])
# 12
t = cur()
beat(two("12", "12b", "Tokyo"), [{"type": "tickers", "title": "ASIE · MARDI 29 DÉCEMBRE", "rows": [
   {"name": "SK hynix", "pct": "+4 %", "at_word": w(t, "hynix"), "up": True, "key": "SKH"},
   {"name": "Nikkei 225 (Tokyo)", "pct": "+0,9 %", "at_word": w(t, "Nikkei"), "up": True, "key": "JPY"}]},
  {"type": "source", "text": CN}])
# 13
t = cur()
beat(scr("13"), [{"type": "screen_counter", "logo": "USD", "kicker": "TAUX US À 10 ANS", "value_from": 4, "value_to": 5.03, "decimals": 2,
   "prefix": "", "suffix": " %", "color": "red", "pill": "L'ARGENT CHER FAIT PEUR À SÉOUL", "desc": "lundi 28 déc. · " + IL}])
# 14
t = cur()
beat(clip("14"), [{"type": "bigtitle", "lines": ["MERCREDI 20 H", "LA FED PARLE"], "at_word": w(t, "mercredi")},
  {"type": "source", "text": BO}])
# 15
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["VRAI DÉPART…", "OU RESPIRATION ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Kospi : −46 % depuis juin, ce que les banques de Wall Street voient pour 2027",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
 cta="long", endcard={"duration": 1.2, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
assert len(B) == len(T)
spec = {"id": "ep149_seoul_kospi", "date_label": "29 décembre 2026", "brand": "Invest Family Fr", "hook_type": "logowall",
 "hook_formula": "coupable inattendu", "cta_angle": "Les marchés montent par l'escalier et descendent par l'ascenseur", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.tradingview.com/news/cnbctv:70aeb7017094b:0/",
  "https://swedenherald.com/article/asian-stock-markets-rise-as-south-koreas-kospi-leads-gains",
  "https://www.kucoin.com/news/flash/kospi-index-rises-22-in-2026-after-ai-driven-rally",
  "https://en.bloomingbit.io/feed/news/126443",
  "https://investinglive.com/news/investinglive-americas-fx-news-wrap-28-dec-us-stocks-fall-as-chip-concerns-temper-santa-claus-rally/",
  "https://www.boursorama.com/bourse/actualites/agenda-france-international-semaine-du-28-decembre-4df450aeaa94bfea1a5f54fd371f767b"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
