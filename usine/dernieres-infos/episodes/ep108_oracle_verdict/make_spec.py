import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep108_oracle_verdict'
D = f'/home/claude/kit/episodes/{EP}'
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
def clip(n, ss=None, cx=None):
    return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
def scr(n): return {"screen": True, "under": clip(n)}
B = []; i = iter(enumerate(T))
def beat(bg, overlays, **kw):
    k, (text, say) = next(i)
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return text
ANC = "ANC Stock Investments (Cboe/CNBC, Reuters) · 14 déc. 2026"; TK = "TradingKey · 14 déc. 2026"; CD = "Chip Dispatch · 13 déc. 2026"
XTB = "XTB · 14 déc. 2026"; SW = "Bloomberg via Swissinfo · 14 déc. 2026"; FW = "Finwire (Bloomberg) · 7 déc. 2026"

t = T[0][0]
beat({"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "ce"))]},
     [{"type": "date", "text": "LUNDI 14 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
      {"type": "bigtitle", "lines": ["CE SOIR,", "TOUT PEUT BASCULER"], "at_word": w(t, "ce")},
      {"type": "stock", "key": "ORCL", "name": "Oracle", "sub": "depuis son record de juin", "pct": "−60 %", "up": False, "size": "big", "y": 1520, "at_word": 0}])
t = T[1][0]
beat(scr("1"),
     [{"type": "screen_counter", "kicker": "CLÔTURE VEN. 11 DÉC.", "logo": "ORCL", "value_from": 160, "value_to": 97.18, "decimals": 2,
       "prefix": "", "suffix": " $", "color": "red", "pill": "PLUS BAS SUR UN AN : 92,27 $ (7 DÉC.)", "desc": f"{TK} · {ANC} · {CD}"}])
t = T[2][0]
beat({"shots": [clip("2"), dict(clip("2b"), at_word=w(t, "Oracle"))]},
     [{"type": "date", "text": "CE SOIR · APRÈS LA CLÔTURE DE WALL STREET", "at_word": 0},
      {"type": "stock", "key": "ORCL", "name": "Oracle", "sub": "résultats du 2e trimestre ce lundi soir", "size": "big", "y": 1480, "at_word": w(t, "Oracle")},
      {"type": "source", "text": f"résultats après la clôture du 14 déc. · {ANC} · {SW}"}])
t = T[3][0]
beat(scr("3"),
     [{"type": "screen_duo", "a": {"kicker": "SI ÇA MONTE DE 15 %", "logo": "ORCL", "value_to": 111.76, "decimals": 2, "prefix": "", "suffix": " $", "color": "green", "desc": "mouvement attendu par les options"},
       "b_at_word": w(t, "baisse"), "b": {"kicker": "SI ÇA BAISSE DE 15 %", "value_to": 82.60, "decimals": 2, "prefix": "", "suffix": " $", "color": "red", "desc": f"{TK} · {ANC}"}}])
t = T[4][0]
beat({"shots": [clip("4"), dict(clip("4b"), at_word=w(t, "Alors"))]},
     [{"type": "bigtitle", "lines": ["DU JAMAIS VU", "DEPUIS 2011"], "at_word": w(t, "jamais")},
      {"type": "source", "text": f"plus fort mouvement attendu par les options · Cboe LiveVol via CNBC · {ANC} · {CD}"}])
t = T[5][0]
beat(clip("5"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[6][0]
beat({"shots": [clip("6"), dict(clip("6b"), at_word=w(t, "intelligence"))]},
     [{"type": "bigtitle", "lines": ["DATA CENTERS", "POUR L'IA"], "at_word": w(t, "data")}])
t = T[7][0]
beat(scr("7"),
     [{"type": "screen_counter", "kicker": "TRÉSORERIE DISPONIBLE", "logo": "ORCL", "value_from": 0, "value_to": -5, "decimals": 0,
       "prefix": "", "suffix": " Md$", "color": "red", "pill": "AU DERNIER TRIMESTRE", "desc": f"flux de trésorerie disponible négatif · {TK} · {ANC}"}])
t = T[8][0]
beat(scr("8"),
     [{"type": "screen_counter", "kicker": "CARNET DE COMMANDES", "logo": "ORCL", "value_from": 0, "value_to": 664, "decimals": 0,
       "prefix": "", "suffix": " Md$", "color": "gold", "pill": "FIN AOÛT 2026", "desc": f"obligations de performance restantes (RPO) · {TK} · {ANC}"}])
t = T[9][0]
beat({"shots": [clip("9"), dict(clip("9b"), at_word=w(t, "OpenAI"))]},
     [{"type": "bigtitle", "lines": ["UN CONTRAT GÉANT", "AVEC OPENAI"], "at_word": w(t, "contrat")},
      {"type": "source", "text": f"financement du contrat OpenAI « en place » selon Oracle (fin nov.) · {CD} · {ANC}"}])
t = T[10][0]
beat(scr("10"),
     [{"type": "screen_counter", "kicker": "CDS 5 ANS · ORACLE", "logo": "ORCL", "value_from": 100, "value_to": 385, "decimals": 0,
       "prefix": "", "suffix": " pb", "color": "red", "pill": "RECORD LE 4 DÉCEMBRE", "desc": f"384,87 pb · obligation 2031 à 8,47 % · Reuters / Markit via {ANC} · {CD}"}])
t = T[11][0]
beat({"shots": [clip("11"), dict(clip("11b"), at_word=w(t, "bougé"))]},
     [{"type": "bigtitle", "lines": ["ANNONCÉ : 12 % ET 13 %", "RÉEL : 2 % ET 8,5 %"], "at_word": w(t, "deux")},
      {"type": "source", "text": f"deux derniers trimestres · {ANC} · {TK}"}])
t = T[12][0]
beat({"shots": [clip("12"), dict(clip("12b"), at_word=w(t, "moitié"))]},
     [{"type": "tickers", "title": "LES GÉANTS DE L'IA SOUS PRESSION", "rows": [
         {"key": "ORCL", "name": "Oracle · depuis juin", "pct": "≈ −60 %", "at_word": w(t, "Oracle"), "up": False},
         {"key": "NVDA", "name": "Nvidia · depuis oct.", "pct": "≈ −50 %", "at_word": w(t, "Nvidia"), "up": False},
         {"key": "SFTBY", "name": "SoftBank · depuis juin", "pct": "≈ −60 %", "at_word": w(t, "valeur"), "up": False}]},
      {"type": "source", "text": f"{XTB} · {CD} (GlobalEye24) · {ANC}"}])
t = T[13][0]
beat({"shots": [clip("13"), dict(clip("13b"), at_word=w(t, "S&P"))]},
     [{"type": "bigtitle", "lines": ["TON ETF MONDE ?", "ILS SONT DEDANS"], "at_word": w(t, "ETF")},
      {"type": "tickers", "title": "WALL STREET", "rows": [{"name": "S&P 500 · vs record", "pct": "≈ −10 %", "at_word": w(t, "S&P"), "up": False}]},
      {"type": "source", "text": f"{SW}"}])
t = T[14][0]
beat({"shots": [clip("14"), dict(clip("14b"), at_word=w(t, "jeudi"))]},
     [{"type": "date", "text": "LA SEMAINE DE VÉRITÉ POUR L'IA", "at_word": 0},
      {"type": "tickers", "title": "LE CALENDRIER", "rows": [
         {"key": "ORCL", "name": "Oracle · résultats", "pct": "lun. 14 déc.", "at_word": w(t, "Oracle"), "up": True},
         {"name": "Prix à la production US", "pct": "mar. 15 déc.", "at_word": w(t, "demain"), "up": True},
         {"key": "MU", "name": "Micron · résultats", "pct": "jeu. 17 déc.", "at_word": w(t, "Micron"), "up": True}]},
      {"type": "source", "text": f"{ANC} · {SW}"}])
t = T[15][0]
beat(clip("15"), [{"type": "bigtitle", "lines": ["TROU D'AIR…", "OU PREMIÈRE FISSURE ?"], "at_word": 1}])
t = T[16][0]
beat({"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Oracle : le verdict de ce soir, décrypté", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "REJOINS LA FAMILLE"}],
     cta="long", endcard={"duration": 1.8, "button": "REJOINS LA FAMILLE", "small": "Telegram gratuit · lien en bio"})
spec = {"id": EP, "date_label": "14 décembre 2026", "brand": "Invest Family Fr", "hook_type": "chip", "hook_formula": "compte à rebours",
        "cta_angle": "22 000 personnes ont déjà une longueur d'avance, il ne manque que toi", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://ancstockinvestments.com/blog/2026/12/14/oracle-earnings-ai-credit-fears/",
                    "https://www.tradingkey.com/analysis/stocks/us-stocks/262347560-oracle-earnings-tonight-orcl-102-29-trendline-15-percent-implied-move-december-14-2026-tradingkey",
                    "https://chipdispatch.com/articles/oracle-braces-for-biggest-earnings-swing",
                    "https://finwire.io/news/stock-markets-news/oracle-options-signal-13-move-ahead-of-dec-14-earnings",
                    "https://www.xtb.com/fr/analyses-marches/avant-l-ouverture-le-petrole-rebondit-apres-les-attaques-dans-le-golfe-les-actions-se-redressent-avant-la-publication-des-resultats-d-oracle",
                    "https://www.swissinfo.ch/eng/us-stock-futures-rise-as-fragile-recovery-holds:-markets-wrap/92535621"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
