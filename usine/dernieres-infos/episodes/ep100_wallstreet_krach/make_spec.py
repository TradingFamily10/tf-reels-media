import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
from beats import B as T
EP = 'ep100_wallstreet_krach'; D = f'/home/claude/kit/episodes/{EP}'
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = {"0":0.62,"0b":0.36,"1":0.52,"2":0.4,"3":0.48,"8":0.55,"9":0.6,"10":0.8,"10b":0.38,"12":0.67}
SS = {}
def clip(n): return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1), "cx": CX.get(n, 0.5)}
def scr(n): return {"screen": True, "under": clip(n)}
BRS = "Reuters (Boursorama) · 10 déc. 2026"; YAH = "Yahoo Finance · 10 déc. 2026"; OPF = "Option Finance · 10 déc. 2026"
GE = "GlobalEye24 · 11 déc. 2026"; MLQ = "MLQ.ai · 11 déc. 2026"; PT = "Portfolio Terminal · 10 déc. 2026"
B = []
def beat(i, bg, ov, **kw):
    t, s = T[i]; b = {"text": t, "say": s, "bg": bg, "overlays": ov}; b.update(kw); B.append(b); return t
t = T[0][0]
beat(0, {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "Wall"))]}, [
 {"type": "date", "text": "VENDREDI 11 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
 {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["WALL STREET", "−3 % EN 1 SÉANCE", "VOICI POURQUOI"]},
 {"type": "ticket", "at_word": w(t, "Wall"), "title": "WALL STREET · JEU. 10/12", "subtitle": "Clôture · Reuters, Yahoo Finance",
  "rows": [["Dow Jones", "−3,13 %"], ["S&P 500", "−2,91 %"], ["Nasdaq", "−3,03 %", "NDAQ"]], "total": ["Capitalisation", "≈ −1 900 Md$"]}])
t = T[1][0]
beat(1, scr("1"), [{"type": "tickers", "title": "LES 4 GRANDS INDICES · JEU. 10/12", "rows": [
  {"name": "Dow Jones", "pct": "−3,13 %", "at_word": w(t, "quatre"), "up": False},
  {"name": "Nasdaq", "key": "NDAQ", "pct": "−3,03 %", "at_word": w(t, "indices"), "up": False},
  {"name": "Russell 2000", "pct": "−2,99 %", "at_word": w(t, "tous"), "up": False},
  {"name": "S&P 500", "pct": "−2,91 %", "at_word": w(t, "autour"), "up": False}]},
 {"type": "source", "text": f"{BRS} · {PT} · {GE}"}])
t = T[2][0]
beat(2, scr("2"), [{"type": "screen_counter", "kicker": "DOW JONES · CLÔTURE JEU. 10/12", "value_from": 50735, "value_to": 49149, "decimals": 0,
  "prefix": "", "suffix": "", "color": "red", "pill": "−1 587 POINTS · −3,13 %", "desc": f"{BRS} · {YAH}"}])
t = T[3][0]
beat(3, scr("3"), [{"type": "screen_counter", "kicker": "SECTEURS DU S&P 500 EN BAISSE", "value_from": 0, "value_to": 11, "decimals": 0,
  "prefix": "", "suffix": " / 11", "color": "red", "pill": "AUCUN REFUGE", "desc": f"{OPF} · {GE}"}])
t = T[4][0]
beat(4, clip("4"), [{"type": "bigtitle", "lines": ["LA FED MONTE…", "ET PRÉVOIT 2 HAUSSES"], "at_word": w(t, "relevé")},
 {"type": "source", "text": f"{BRS} · {YAH}"}])
t = T[5][0]
beat(5, scr("5"), [{"type": "screen_counter", "kicker": "INFLATION SOUS-JACENTE US · NOVEMBRE", "value_from": 0, "value_to": 2.9, "decimals": 1,
  "prefix": "", "suffix": " %", "color": "gold", "pill": "PUBLIÉE JEUDI 10/12", "desc": f"{OPF} · {YAH}"}])
t = T[6][0]
beat(6, clip("6"), [{"type": "bigtitle", "lines": ["QUI A FAIT", "CRAQUER LE MARCHÉ ?"], "at_word": w(t, "qui")}])
t = T[7][0]
beat(7, clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[8][0]
beat(8, clip("8"), [{"type": "bigtitle", "lines": ["L'ARGENT DE L'IA", "COMMENCE À MANQUER"], "at_word": w(t, "argent")}])
t = T[9][0]
beat(9, clip("9"), [{"type": "news", "at_word": 0, "left": "VIRGINIE-OCCIDENTALE", "right": "DÉC. 2026", "tag": "IA · DATA CENTER SUSPENDU",
  "headline": "Nscale, soutenu par Nvidia, suspend un data center faute de financement", "highlight": "faute de financement", "sub": f"{BRS} · {OPF}"},
 {"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "soutien de Nscale", "y": 1480, "at_word": w(t, "Nvidia")}])
t = T[10][0]
beat(10, {"shots": [{"screen": True, "under": clip("10")}]}, [{"type": "tickers", "title": "WALL STREET · JEUDI 10 DÉCEMBRE", "rows": [
  {"name": "Nvidia", "key": "NVDA", "pct": "−5,46 %", "at_word": w(t, "Nvidia"), "up": False},
  {"name": "Caterpillar", "key": "CAT", "pct": "−7,86 %", "at_word": w(t, "Caterpillar"), "up": False}]},
 {"type": "source", "text": f"{BRS} · {PT} · {GE}"}])
t = T[11][0]
beat(11, scr("11"), [{"type": "screen_logos", "kicker": "CEUX QUI PÈSENT LE PLUS · S&P 500", "value_from": 0, "value_to": -2.91, "decimals": 2, "suffix": " %", "color": "red",
  "pill": "PLUS DE 100 MD$ PERDUS CHACUN", "keys": ["AAPL", "MSFT", "GOOGL", "NVDA"], "desc": f"Apple · Microsoft · Alphabet · Nvidia · {YAH} · {PT}"}])
t = T[12][0]
beat(12, {"shots": [{"screen": True, "under": clip("12")}]}, [{"type": "tickers", "title": "ASIE · VENDREDI 11/12 · EN SÉANCE", "rows": [
  {"name": "Kospi (Séoul)", "pct": "−4,6 %", "at_word": w(t, "Séoul"), "up": False},
  {"name": "Nikkei (Tokyo)", "pct": "−3,2 %", "at_word": w(t, "Tokyo"), "up": False}]},
 {"type": "source", "text": f"{MLQ} · {GE}"}])
t = T[13][0]
beat(13, clip("13"), [{"type": "bigtitle", "lines": ["TON PEA", "EST CONCERNÉ"], "at_word": w(t, "PEA")}])
t = T[14][0]
beat(14, {"shots": [clip("14"), dict(clip("14b"), at_word=w(t, "l'ouverture"))]}, [{"type": "bigtitle", "lines": ["9 H", "OUVERTURE DU CAC 40"], "at_word": w(t, "9")}])
t = T[15][0]
beat(15, clip("15"), [{"type": "bigtitle", "lines": ["COUP DE FROID…", "OU VRAIE CORRECTION ?"], "at_word": w(t, "coup")}])
t = T[16][0]
beat(16, {"blur_prev": True}, [{"type": "cta_telegram", "notif": "Wall Street −3 % : ce qui attend Paris ce matin", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
  "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "REJOINS LA FAMILLE"}], cta="long",
  endcard={"duration": 1.8, "button": "REJOINS LA FAMILLE", "small": "Telegram gratuit · lien en bio"})
spec = {"id": EP, "date_label": "11 décembre 2026", "brand": "Invest Family Fr", "hook_type": "breaking", "hook_formula": "compte à rebours",
        "cta_angle": "La prochaine secousse, tu veux la subir ou la voir venir ?", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.boursorama.com/bourse/actualites/wall-street-termine-en-nette-baisse-avec-l-ia-et-l-inflation-60e832ad1d43522f81a0444c93637715",
                    "https://www.optionfinance.fr/info-financiere-en-continu/d/2026-12-10-wall-street-decroche-les-inquietudes-depassent-desormais-le-seul-secteur-de-lia.html",
                    "https://finance.yahoo.com/markets/article/stock-market-sell-off-wipes-15-trillion-off-wall-street-as-nvidia-sinks-to-november-low-185226768.html",
                    "https://portfolio-terminal.com/markets/stock-market-close/december-10-2026",
                    "https://globaleye24.com/fr/news/wall-street-suffers-near-record-uniform-3-pct-selloff-4808",
                    "https://mlq.ai/news/kospi-sinks-nearly-4-and-nikkei-27-as-wall-streets-rout-hits-asia/"],
        "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
