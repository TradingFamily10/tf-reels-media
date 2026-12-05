import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep82_nvidia_comptes'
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


BO = "Boursorama (Reuters) · 4 déc. 2026"
BG = "BigGo Finance · 4 déc. 2026"
SA = "StockAnalysis · 4 déc. 2026"
YF = "Yahoo Finance · 4 déc. 2026"
AF = "AFP (Bourse Direct) · 4 déc. 2026"

# 0 — accroche logowall, formule « coupable inattendu »
t = "Ce n'est pas l'emploi qui a fait plonger Wall Street hier. C'est Nvidia."
beat(t, "Ce n'est pas l'emploi qui a fait plonger Wall Street hier... C'est Nvidia.",
     scr("0"),
     [{"type": "date", "text": "SAMEDI 5 DÉCEMBRE 2026 · BILAN DE LA SEMAINE", "until_beat": 0},
      {"type": "screen_logos", "kicker": "NVIDIA · VALEUR EFFACÉE VEN. 4/12", "value_from": 0, "value_to": 280, "decimals": 0,
       "prefix": "−", "suffix": " MD$", "color": "red", "pill": "−7,8 % EN UNE SÉANCE",
       "keys": ["NVDA", "ARM", "AMD", "AVGO", "INTC", "CRWV"], "desc": f"{BG} · {BO}"}])

t = "Plus de 280 milliards de dollars, partis en une seule séance."
beat(t, "Plus de deux cent quatre-vingts milliards de dollars... partis en une seule séance.",
     clip("1"),
     [{"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "Clôture ven. 4/12 · 138,81 $", "pct": "−7,8 %", "up": False,
       "at_word": w(t, "280")},
      {"type": "source", "text": f"{BO} · {BG}"}])

t = "Et ce n'est pas le pire : Arm, AMD, Broadcom, Intel… toute l'I.A. a sauté."
beat(t, "Et ce n'est pas le pire... Arm, A.M.D., Broadcom, Intel... toute l'I.A. a sauté.",
     scr("3"),
     [{"type": "tickers", "title": "CLÔTURE · VEN. 4/12", "rows": [
        {"name": "Arm", "pct": "< −10 %", "at_word": w(t, "Arm"), "key": "ARM"},
        {"name": "AMD", "pct": "< −8 %", "at_word": w(t, "AMD"), "key": "AMD"},
        {"name": "Broadcom", "pct": "< −7 %", "at_word": w(t, "Broadcom"), "key": "AVGO"},
        {"name": "Intel", "pct": "< −7 %", "at_word": w(t, "Intel"), "key": "INTC"}]},
      {"type": "source", "text": f"{BG} · Boursorama · 4 déc. 2026"}])

t = "L'indice des semi-conducteurs de Philadelphie plonge de 6,4 %."
beat(t, "L'indice des semi-conducteurs de Philadelphie plonge de plus de six pour cent.",
     scr("4"),
     [{"type": "screen_counter", "kicker": "INDICE SOX · VEN. 4/12", "value_from": 0, "value_to": 6.4, "decimals": 1,
       "prefix": "−", "suffix": " %", "color": "red", "pill": "LES PUCES DÉCROCHENT",
       "desc": f"{BO} · {BG}"}])

t = "Le Nasdaq chute de 2,37 %. Le S&P 500, de 1,47 %."
beat(t, "Le Nasdaq chute de plus de deux pour cent... le S. and P. cinq cents, de près d'un et demi.",
     scr("5"),
     [{"type": "screen_duo",
       "a": {"kicker": "NASDAQ", "value_to": 2.37, "decimals": 2, "prefix": "−", "suffix": " %", "color": "red",
             "desc": "24 186,78 pts"},
       "b_at_word": w(t, "S&P"),
       "b": {"kicker": "S&P 500", "value_to": 1.47, "decimals": 2, "prefix": "−", "suffix": " %", "color": "red",
             "desc": f"{BO} · {AF}"}}])

t = "Alors, qui a fait vaciller le roi de l'I.A. ?"
beat(t, "Alors... qui a fait vaciller le roi de l'I.A. ?",
     clip("6"),
     [{"type": "bigtitle", "lines": ["QUI A FAIT VACILLER", "LE ROI DE L'I.A. ?"], "at_word": 1}])

t = "Ce dossier, je le suis en direct sur mon Telegram. Lien en bio."
beat(t, t, clip("7"),
     [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "D'abord, le doute : OpenAI serait près de 20 % sous son objectif de revenus."
beat(t, "D'abord, le doute... OpenAI serait près de vingt pour cent sous son objectif de revenus.",
     clip("8"),
     [{"type": "news", "at_word": w(t, "OpenAI"), "left": "ÉTATS-UNIS · INTELLIGENCE ARTIFICIELLE", "right": "4 DÉC.", "tag": "WSJ",
       "headline": "OpenAI : environ 50 milliards de dollars de revenus annualisés, près de 20 % sous l'objectif interne",
       "highlight": "20 % sous l'objectif", "sub": f"Wall Street Journal via {BG} · Boursorama · 4 déc. 2026"}])

t = "Ensuite, l'emploi américain : 6 000 postes détruits en novembre, au lieu de 90 000 créés."
beat(t, "Ensuite, l'emploi américain... six mille postes détruits en novembre, au lieu de quatre-vingt-dix mille créés.",
     scr("9"),
     [{"type": "screen_duo",
       "a": {"kicker": "EMPLOIS US · NOVEMBRE", "value_to": 6000, "decimals": 0, "prefix": "−", "suffix": "", "color": "red",
             "desc": "chômage : 4 %"},
       "b_at_word": w(t, "90"),
       "b": {"kicker": "ATTENDUS", "value_to": 90000, "decimals": 0, "prefix": "+", "suffix": "", "color": "gold",
             "desc": f"Boursorama · {BG}"}}])

t = "Mais la vraie bombe tombe après la clôture."
beat(t, "Mais la vraie bombe... tombe après la clôture.",
     clip("10"),
     [{"type": "bigtitle", "lines": ["LA VRAIE BOMBE", "APRÈS LA CLÔTURE"], "at_word": w(t, "bombe")}])

t = "Nvidia repousse ses comptes trimestriels, une première depuis 2006, et reconnaît des failles dans ses contrôles internes."
beat(t, "Nvidia repousse ses comptes trimestriels, une première depuis deux mille six... et reconnaît des failles dans ses contrôles internes.",
     clip("11"),
     [{"type": "news", "at_word": 1, "left": "ÉTATS-UNIS · GENDARME BOURSIER", "right": "4 DÉC.", "tag": "NT 10-Q",
       "headline": "Nvidia retarde son rapport trimestriel et signale des faiblesses importantes de contrôle interne",
       "highlight": "retarde", "sub": f"{SA} · {YF}"}])

t = "En cause, selon Nvidia : des relations de sa direction qui auraient dû être déclarées. Et ne l'ont pas été."
beat(t, "En cause, selon Nvidia... des relations de sa direction qui auraient dû être déclarées. Et ne l'ont pas été.",
     clip("13"),
     [{"type": "news", "at_word": w(t, "relations"), "left": "CONSEIL D'ADMINISTRATION", "right": "DEPUIS LE 8 NOV.", "tag": "ENQUÊTE INTERNE",
       "headline": "Conflits d'intérêts : des relations de la direction non déclarées, selon le document déposé par Nvidia",
       "highlight": "non déclarées", "sub": f"{SA} · {YF}"}])

t = "Après la clôture, encore −2,7 %. Nvidia assure que ses comptes passés restent justes."
beat(t, "Après la clôture, encore près de trois pour cent de moins... Nvidia assure que ses comptes passés restent justes.",
     clip("14"),
     [{"type": "stock", "key": "NVDA", "name": "Nvidia", "sub": "Après la clôture · ven. 4/12", "pct": "−2,7 %", "up": False, "at_word": 0},
      {"type": "source", "text": f"{SA} · {BG}"}])

t = "Et la Fed ne lâche rien : 92,6 % des investisseurs parient sur une hausse de taux."
beat(t, "Et la Fède ne lâche rien... plus de neuf investisseurs sur dix parient sur une hausse de taux.",
     scr("15"),
     [{"type": "screen_counter", "kicker": "PROBA. HAUSSE FED · 9 DÉC.", "value_from": 0, "value_to": 92.6, "decimals": 1,
       "prefix": "", "suffix": " %", "color": "gold", "pill": "+0,25 POINT ATTENDU",
       "desc": f"Boursorama · {BG}"}])

t = "Mercredi 9 décembre : les comptes de Nvidia, et la décision de la Fed."
beat(t, "Mercredi neuf décembre... les comptes de Nvidia, et la décision de la Fède.",
     clip("16"),
     [{"type": "date", "text": "MER. 9/12 : COMPTES DE NVIDIA · DÉCISION DE LA FED", "at_word": 0}])

t = "Et toi : simple trou d'air, ou début d'une crise de confiance pour l'I.A. ?"
beat(t, "Et toi... simple trou d'air, ou début d'une crise de confiance pour l'I.A. ?",
     clip("17"),
     [{"type": "bigtitle", "lines": ["TROU D'AIR", "OU CRISE ?"], "at_word": 3}])

t = ("Le week-end, les marchés dorment. Moi, je prépare ta semaine sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées et mes opportunités en temps réel. On est déjà plus de 22 000. Le lien est en bio.")
say = ("Le week-end, les marchés dorment... Moi, je prépare ta semaine sur mon Telegram gratuit : l'actu géopolitique et financière décortiquée, "
       "mes analyses d'actions détaillées et mes opportunités en temps réel. On est déjà plus de vingt-deux mille... Le lien est en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Nvidia : ce qui t'attend mercredi", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "5 décembre 2026", "brand": "Invest Family Fr", "hook_type": "logowall",
        "hook_formula": "coupable inattendu", "cta_angle": "Le week-end, les marchés dorment : je prépare ta semaine sur Telegram",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad",
                  "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://www.boursorama.com/bourse/actualites/wall-street-recule-et-cloture-une-semaine-mouvementee-la-ou-elle-avait-commence-d6f295fc75efbb4b30627e4b98588bb7",
                    "https://finance.biggo.com/news/62efa3b5-a306-4f17-afec-5f7ca3927ed3",
                    "https://stockanalysis.com/news/nvidia-delays-10-q-material-weaknesses/",
                    "https://finance.yahoo.com/technology/article/nvidia-delays-10-q-report-after-revealing-a-breakdown-in-internal-safeguards-what-else-dont-investors-know-232919684.html",
                    "https://www.boursorama.com/bourse/actualites/emploi-et-valeurs-technologiques-au-menu-de-wall-street-53e0430fee02c0a95cf12624391b94a4",
                    "https://www.boursedirect.fr/fr/actualites/categorie/economie/wall-street-finit-dans-le-rouge-la-tech-cale-afp-69dda32f860d3f4a65099644198f8849218b0757"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.")
