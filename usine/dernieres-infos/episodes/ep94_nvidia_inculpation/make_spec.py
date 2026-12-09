import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep94_nvidia_inculpation'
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

AP = "AP (PBS NewsHour) · 8 déc. 2026"
ABC = "ABC News · 9 déc. 2026"
BRS = "AFP (Boursorama) · 8 déc. 2026"
RTR = "Reuters (Investing.com) · 9 déc. 2026"
GZ = "GazeWire · 9 déc. 2026"
YF = "Yahoo Finance · cours au 8 déc. 2026"
SEC = "SEC · formulaire NT 10-Q · 4 déc. 2026"
SA = "StockAnalysis · Yahoo Finance · 4 déc. 2026"
VP = "VistaP Global · 8 déc. 2026"
REG = "The Register · Fortune · mars 2026"

t = "−14 % en une semaine. Et Nvidia n'a plus que quelques heures pour rendre ses comptes."
beat(t, "Moins quatorze pour cent en une semaine... Et Nvidia n'a plus que quelques heures pour rendre ses comptes.",
     scr("0"),
     [{"type": "date", "text": "MERCREDI 9 DÉCEMBRE 2026 · AVANT L'OUVERTURE", "until_beat": 0},
      {"type": "screen_logos", "kicker": "NVIDIA · DU 2 AU 8 DÉCEMBRE", "value_from": 0, "value_to": 14, "decimals": 0, "prefix": "−", "suffix": " %", "color": "red",
       "pill": "COMPTES ATTENDUS CE MERCREDI", "keys": ["NVDA", "SSU", "SKH"], "desc": f"{YF} · {BRS}"}])

t = "Hier soir, la Justice américaine a inculpé le patron d'une entreprise chinoise d'électronique."
beat(t, "Hier soir, la Justice américaine a inculpé le patron d'une entreprise chinoise d'électronique.",
     {"shots": [clip("1"), dict(clip("1b"), at_word=w(t, "patron"))]},
     [{"type": "news", "at_word": 2, "left": "JUSTICE AMÉRICAINE", "right": "8 DÉC. 2026", "tag": "PUCES I.A.",
       "headline": "Un patron chinois accusé d'avoir détourné vers la Chine des serveurs équipés de puces Nvidia",
       "highlight": "détourné vers la Chine", "sub": f"{AP} · {ABC}"}])

t = "Il aurait fait passer en Chine des serveurs remplis de puces Nvidia, via Megaspeed, une société de Singapour."
beat(t, "Il aurait fait passer en Chine des serveurs remplis de puces Nvidia... via Mégaspide, une société de Singapour.",
     {"shots": [clip("2"), dict(clip("2b"), at_word=w(t, "Megaspeed"))]},
     [{"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "Ses puces au cœur de l'enquête", "y": 1480, "at_word": w(t, "Nvidia")},
      {"type": "source", "text": f"{AP} · {ABC} · {BRS}"}])

t = "Et ce matin, l'onde de choc touche Séoul : Samsung et SK Hynix reculent d'environ 2 %."
beat(t, "Et ce matin, l'onde de choc touche Séoul... Samsung et S.K. Hynix reculent d'environ deux pour cent.",
     {"screen": True, "under": clip("3")},
     [{"type": "tickers", "title": "ASIE · MERCREDI MATIN",
       "rows": [{"name": "Samsung", "pct": "≈ −2 %", "at_word": w(t, "Samsung"), "key": "SSU", "up": False},
                {"name": "SK Hynix", "pct": "≈ −2 %", "at_word": w(t, "Hynix"), "key": "SKH", "up": False}]},
      {"type": "source", "text": f"{RTR} · {GZ} · Kaohoon · 9 déc. 2026"}])

t = "Nvidia a fini mardi à 129,86 dollars, contre 151,72 dollars il y a une semaine."
beat(t, "Nvidia a fini mardi sous les cent trente dollars... contre plus de cent cinquante il y a une semaine.",
     scr("4"),
     [{"type": "screen_duo", "a": {"kicker": "NVIDIA · CLÔTURE MER. 2/12", "value_to": 151.72, "decimals": 2, "prefix": "", "suffix": " $", "color": "gold", "desc": YF},
       "b_at_word": 0, "b": {"kicker": "NVIDIA · CLÔTURE MAR. 8/12", "value_to": 129.86, "decimals": 2, "prefix": "", "suffix": " $", "color": "red", "desc": f"−14 % · {BRS}"}}])

t = "Alors, pourquoi ce dossier fait-il si peur ?"
beat(t, "Alors... pourquoi ce dossier fait-il si peur ?", clip("6"),
     [{"type": "bigtitle", "lines": ["POURQUOI", "CETTE PEUR ?"], "at_word": 1}])

t = "Ce dossier, je le suis heure par heure sur mon Telegram. Lien en bio."
beat(t, t.replace("Telegram", "Télégrame"), clip("7"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Parce que Nvidia n'a toujours pas publié ses comptes du trimestre. Une première depuis 2006."
beat(t, "Parce que Nvidia n'a toujours pas publié ses comptes du trimestre... Une première depuis deux mille six.",
     clip("8"),
     [{"type": "news", "at_word": 0, "left": "DÉPÔT À LA SEC", "right": "4 DÉC. 2026", "tag": "NVIDIA",
       "headline": "Nvidia prévient que ses comptes du trimestre clos le 25 octobre seront publiés en retard",
       "highlight": "en retard", "sub": f"{SEC} · {SA}"}])

t = "En cause : une enquête interne, des failles de contrôle, et des livraisons à revérifier."
beat(t, "En cause : une enquête interne, des failles de contrôle... et des livraisons à revérifier.",
     {"shots": [clip("9"), dict(clip("9b"), at_word=w(t, "livraisons"))]},
     [{"type": "source", "text": f"{SEC}"}])

t = "Et l'affaire est lourde : 2,5 milliards de dollars de technologie Nvidia auraient été détournés."
beat(t, "Et l'affaire est lourde... deux milliards et demi de dollars de technologie Nvidia auraient été détournés.",
     scr("10"),
     [{"type": "screen_counter", "kicker": "TECHNOLOGIE NVIDIA DÉTOURNÉE", "value_from": 0, "value_to": 2.5, "decimals": 1, "prefix": "", "suffix": " Md$", "color": "red",
       "pill": "SELON L'ACCUSATION · VOLET DE MARS 2026", "desc": f"{AP} · {REG}", "logo": "NVDA"}])

t = "Nvidia n'est pas poursuivie, et Megaspeed assure être en règle."
beat(t, "Nvidia n'est pas poursuivie... et Mégaspide assure être en règle.",
     clip("11"),
     [{"type": "source", "text": f"{AP} · {ABC}"}])

t = "Mais ce soir à 20 h, la Fed devrait monter ses taux d'un quart de point."
beat(t, "Mais ce soir à vingt heures, la Fède devrait monter ses taux d'un quart de point.",
     scr("12"),
     [{"type": "screen_counter", "kicker": "FED · CE SOIR 20 H", "value_from": 4, "value_to": 4.25, "decimals": 2, "prefix": "", "suffix": " %", "color": "gold",
       "pill": "HAUSSE DE 0,25 POINT ATTENDUE À ≈ 95 %", "desc": f"{VP} · {RTR}"}])

t = "Et pour toi ? Le dollar est au plus haut depuis 21 mois face à l'euro."
beat(t, "Et pour toi ? Le dollar est au plus haut depuis vingt et un mois... face à l'euro.",
     scr("14"),
     [{"type": "screen_duo", "a": {"kicker": "EURO / DOLLAR · 26 NOV.", "value_to": 1.097, "decimals": 3, "prefix": "", "suffix": " $", "color": "gold", "desc": "Yahoo Finance"},
       "b_at_word": w(t, "euro"), "b": {"kicker": "EURO / DOLLAR · CE MATIN", "value_to": 1.086, "decimals": 3, "prefix": "", "suffix": " $", "color": "red", "desc": f"Dollar au plus haut depuis 21 mois · {RTR} · {GZ}"}}])

t = "Ton plein et tes actions américaines coûtent donc plus cher."
beat(t, "Ton plein et tes actions américaines coûtent donc plus cher.",
     clip("15"), [])

t = "Alors, simple tempête pour Nvidia… ou fin de règne pour la reine de l'I.A. ?"
beat(t, "Alors... simple tempête pour Nvidia... ou fin de règne pour la reine de l'I.A. ?",
     clip("16"),
     [{"type": "bigtitle", "lines": ["SIMPLE TEMPÊTE,", "OU FIN DE RÈGNE ?"], "at_word": 1}])

t = ("22 000 personnes ont déjà une longueur d'avance. Il ne manque que toi. Sur mon canal Telegram gratuit : "
     "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. "
     "Entre dans le canal, lien en bio.")
say = ("Plus de vingt-deux mille personnes ont déjà une longueur d'avance... Il ne manque que toi. Sur mon canal Télégrame gratuit : "
       "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. "
       "Entre dans le canal, lien en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Nvidia, Fed, dollar : la journée décisive décortiquée", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "9 décembre 2026", "brand": "Invest Family Fr", "hook_type": "logowall", "hook_formula": "compte à rebours",
        "cta_angle": "22 000 personnes ont déjà la longueur d'avance. Il manque toi.", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.pbs.org/newshour/nation/chinese-ceo-working-on-behalf-of-megaspeed-diverted-nvidia-ai-chips-to-china-u-s-indictment-alleges",
                    "https://www.abc.net.au/news/2026-12-09/us-megaspeed-indictment-chip-smuggling/107477716",
                    "https://www.boursorama.com/bourse/actualites/wall-street-termine-en-hausse-se-reprend-avant-la-fed-f47d4c713331c9147b7a07e85ee94147",
                    "https://www.investing.com/news/economy-news/asian-shares-dip-on-tech-losses-as-nvidia-fed-jitters-weigh-5075249",
                    "https://gazewire.com/economy/capital-markets/asian-equities-slide-on-tech-weakness-ahead-of-fed-decision",
                    "https://www.kaohooninternational.com/markets/596223",
                    "https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000095/q3fy27nt10-q.htm",
                    "https://stockanalysis.com/news/nvidia-delays-10-q-material-weaknesses/",
                    "https://vistapglobal.com/wall-street-closes-higher-as-tech-rebounds-ahead-of-wednesdays-fed-decision-daily-market-summary-for-tuesday-december-8-2026-amzn-ant-bug-eprx-gs-googl-modd-nvda-okta-panw-sail-ser/",
                    "https://www.theregister.com/2026/03/20/supermicro_nvidia_gpu_charges/",
                    "https://fortune.com/2026/03/19/supermicro-arrested-founder-smuggling-gpu-china/",
                    "https://world-today-journal.com/asian-stocks-open-lower-ahead-of-fed-decision-nvidia-filing-delay/",
                    "Yahoo Finance chart API : NVDA, 005930.KS, 000660.KS, EURUSD=X (9 déc. 2026, 04h50)"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats", sum(len(b['say'].split()) for b in B), "mots")
