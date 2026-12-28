import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep87_microsoft_semaine'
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

MF = "The Motley Fool · 5 déc. 2026"
CC = "The Company Chronicle (cours de clôture) · 6 déc. 2026"
PL = "Pluang / Motley Fool · 6 déc. 2026"
UN = "US News America · 6 déc. 2026"
NG = "N Globe News · 4 déc. 2026"
JC = "JeChange (données MSCI au 30/09/2026) · 27 oct. 2026"

# 0 — accroche chip, formule « contre-intuitif »
t = "Le S&P 500 n'a pas bougé. Microsoft, lui, a perdu 320 milliards."
beat(t, "Le S. and P. cinq cents n'a pas bougé... Microsoft, lui, a perdu trois cent vingt milliards.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "Microsoft"))]},
     [{"type": "date", "text": "SEMAINE DU 30 NOV. AU 4 DÉC. 2026", "until_beat": 0},
      {"type": "bigtitle", "lines": ["−320 MILLIARDS $", "EN UNE SEMAINE"], "at_word": 0},
      {"type": "stock", "key": "MSFT", "name": "Microsoft", "sub": "Semaine du 30/11 au 4/12", "pct": "−8,7 %", "up": False,
       "size": "big", "y": 1520, "at_word": w(t, "Microsoft")}])

t = "Vendredi soir, l'action a clôturé à 450 dollars, contre 492 une semaine plus tôt."
beat(t, "Vendredi soir, l'action a clôturé à quatre cent cinquante dollars... contre presque cinq cents une semaine plus tôt.",
     scr("2"),
     [{"type": "screen_duo",
       "a": {"kicker": "MICROSOFT · VEN. 27/11", "value_to": 492.85, "decimals": 2, "prefix": "", "suffix": " $", "color": "gold",
             "desc": "clôture"},
       "b_at_word": w(t, "450"),
       "b": {"kicker": "MICROSOFT · VEN. 4/12", "value_to": 450.00, "decimals": 2, "prefix": "", "suffix": " $", "color": "red",
             "desc": f"PIRE SEMAINE DEPUIS MARS 2020 · {CC}"}}])

t = "Alors, pourquoi le géant de Windows décroche-t-il presque tout seul ?"
beat(t, "Alors... pourquoi le géant de Windows décroche-t-il presque tout seul ?",
     clip("5"),
     [{"type": "bigtitle", "lines": ["POURQUOI", "MICROSOFT ?"], "at_word": w(t, "pourquoi")}])

t = "Cette chute, je la décortique en direct sur mon Telegram. Lien en bio."
beat(t, "Cette chute, je la décortique en direct sur mon Telegram. Lien en bio.", clip("6"),
     [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Premier coupable : OpenAI. Microsoft en détient environ 27 %."
beat(t, "Premier coupable... OpenAI. Microsoft en détient environ vingt-sept pour cent.",
     scr("7"),
     [{"type": "screen_counter", "kicker": "PART DE MICROSOFT DANS OPENAI", "value_from": 0, "value_to": 27, "decimals": 0,
       "prefix": "≈ ", "suffix": " %", "color": "gold", "pill": "SELON MICROSOFT", "desc": f"{MF}", "logo": "MSFT"}])

t = "Or selon le Wall Street Journal, OpenAI a fini novembre à 50 milliards de dollars de revenus annualisés."
beat(t, "Or selon le Wall Street Journal, OpenAI a fini novembre à cinquante milliards de dollars de revenus annualisés.",
     clip("8"),
     [{"type": "news", "at_word": w(t, "Journal"), "left": "WALL STREET JOURNAL", "right": "FIN NOV.", "tag": "OPENAI",
       "headline": "OpenAI termine novembre à environ 50 milliards de dollars de revenus annualisés",
       "highlight": "50 milliards", "sub": f"{MF} · {CC}"}])

t = "C'est près de 20 % sous son objectif interne. OpenAI conteste."
beat(t, "C'est près de vingt pour cent sous son objectif interne... OpenAI conteste.",
     scr("9"),
     [{"type": "screen_counter", "kicker": "OPENAI · ÉCART À L'OBJECTIF", "value_from": 0, "value_to": 20, "decimals": 0,
       "prefix": "≈ −", "suffix": " %", "color": "red", "pill": "OPENAI CONTESTE", "desc": f"{MF} · {PL}"}])

t = "Le problème : OpenAI s'est engagée à acheter 250 milliards de dollars de services Azure à Microsoft."
beat(t, "Le problème... OpenAI s'est engagée à acheter deux cent cinquante milliards de dollars de services Azure à Microsoft.",
     scr("10"),
     [{"type": "screen_counter", "kicker": "ENGAGEMENT D'OPENAI SUR AZURE", "value_from": 0, "value_to": 250, "decimals": 0,
       "prefix": "", "suffix": " Md$", "color": "gold", "pill": "SERVICES CLOUD MICROSOFT", "desc": f"{MF} · {PL}", "logo": "MSFT"}])

t = "Deuxième coup : la panne géante de Microsoft 365 en novembre. Près de 500 millions de dollars de revenus perdus."
beat(t, "Deuxième coup... la panne géante de Microsoft trois cent soixante-cinq en novembre. Près de cinq cents millions de dollars de revenus perdus.",
     scr("12"),
     [{"type": "screen_counter", "kicker": "PANNE MICROSOFT 365 · NOVEMBRE", "value_from": 0, "value_to": 500, "decimals": 0,
       "prefix": "−", "suffix": " M$", "color": "red", "pill": "ESTIMATION CNBC", "desc": f"{MF} · {PL}", "logo": "MSFT"}])

t = "Et toi, ça te concerne : Microsoft pèse 4 % du MSCI World, l'indice des ETF Monde de nombreux PEA."
beat(t, "Et toi, ça te concerne... Microsoft pèse quatre pour cent du M.S.C.I. World, l'indice des E.T.F. Monde de nombreux P.E.A.",
     scr("14"),
     [{"type": "screen_counter", "kicker": "POIDS DE MICROSOFT · MSCI WORLD", "value_from": 0, "value_to": 4, "decimals": 0,
       "prefix": "", "suffix": " %", "color": "gold", "pill": "3e PLUS GROSSE LIGNE DE L'INDICE", "desc": f"{JC}", "logo": "MSFT"}])

t = "Prochain test : dès dimanche soir, les contrats américains rouvrent. Puis mercredi 9 décembre, la Fed."
beat(t, "Prochain test... dès dimanche soir, les contrats américains rouvrent. Puis mercredi neuf décembre, la Fed.",
     {"shots": [clip("4"), dict(clip("15"), at_word=w(t, "mercredi"))]},
     [{"type": "date", "text": "MERCREDI 9 DÉCEMBRE · DÉCISION DE LA FED", "at_word": w(t, "mercredi")},
      {"type": "stock", "key": "MSFT", "name": "Microsoft", "sub": "À suivre à la réouverture", "y": 1500, "at_word": w(t, "contrats")},
      {"type": "source", "text": f"{UN} · hausse de taux attendue (CME FedWatch)"}])

t = "Alors, simple trou d'air, ou fin de l'euphorie sur l'I.A. ?"
beat(t, "Alors... simple trou d'air, ou fin de l'euphorie sur l'I.A. ?",
     clip("16"),
     [{"type": "bigtitle", "lines": ["TROU D'AIR", "OU FIN DE L'EUPHORIE ?"], "at_word": w(t, "trou")}])

t = ("Pendant que les marchés paniquent, sur mon Telegram on garde la tête froide. L'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées et mes opportunités en temps réel, gratuitement. Plus de 22 000 personnes. Rejoins la famille, lien en bio.")
say = ("Pendant que les marchés paniquent, sur mon Telegram on garde la tête froide... L'actu géopolitique et financière décortiquée, "
       "mes analyses d'actions détaillées et mes opportunités en temps réel, gratuitement. Plus de vingt-deux mille personnes. Rejoins la famille, lien en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Microsoft : ce que je regarde à la réouverture", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "REJOINS LA FAMILLE"}],
     cta="long", endcard={"duration": 1.8, "button": "REJOINS LA FAMILLE", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "6 décembre 2026", "brand": "Invest Family Fr", "hook_type": "chip",
        "hook_formula": "contre-intuitif", "cta_angle": "Pendant que les marchés paniquent, sur mon Telegram on garde la tête froide",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.fool.com/investing/2026/12/05/microsoft-stock-just-lost-usd320-billion-in-a-week-more-than-nvidia-here-s-what-investors-should-do/",
                    "https://thecompanychronicle.com/story/microsoft-worst-week-since-march-2020-8-7-percent-december-6-2026",
                    "https://pluang.com/en/news-feed/saham-microsoft-turun-320-miliar-dolar-dalam-sepekan",
                    "https://usnewsamerica.com/the-morning-briefing-sunday-december-6-2026/",
                    "https://nglobenews.com/en/article/us-stocks-close-dec4-ai-selloff-wipes-week-gains-2026-12-04",
                    "https://www.jechange.fr/banques/news/etf-world-9-entreprises-27-85-pourcent-indice-ia-concentration-epargne"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.")
