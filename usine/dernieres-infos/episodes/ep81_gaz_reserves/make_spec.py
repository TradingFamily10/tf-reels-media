import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep81_gaz_reserves'
D = f'/home/claude/kit/episodes/{EP}'
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json'))
def clip(n): return {"clip": f"b{n}.mp4", "ss": 1, "cx": CX.get(n, 0.5)}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def beat(text, say, bg, overlays, **kw):
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return b

GC = "Le Grand Continent (données AGSI) · 4 déc. 2026"
LE = "L'EnerGeek (données GIE) · 3 déc. 2026"
EM = "Économie Matin · 3 déc. 2026"
JC = "JeChange · déc. 2026"
CDE = "AFP via Connaissance des Énergies · 9 nov. 2026"
TS = "TASS · 4 déc. 2026"
NQ = "Newsquawk · 4 déc. 2026"
QC = "QC Intelligence · 2 déc. 2026"

t = "La France a vidé un cinquième de ses réserves de gaz en un seul mois."
beat(t, "La France a vidé un cinquième de ses réserves de gaz... en un seul mois.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "réserves"))]},
     [{"type": "hook_bignum", "value_to": 21, "prefix": "−", "suffix": " pts", "unit": "STOCKS DE GAZ · FRANCE",
       "label": "Novembre 2026 · de 86 % à 65 % de remplissage", "logos": [],
       "reveal_at_word": w(t, "seul"), "count_dur": 1.0}])

t = "Et ce n'est pas le pire : un rythme jamais vu à cette saison."
beat(t, "Et ce n'est pas le pire... un rythme jamais vu à cette saison.",
     clip("1"),
     [{"type": "news", "at_word": w(t, "rythme"), "left": "ÉNERGIE · FRANCE", "right": "4 DÉC.", "tag": "GAZ",
       "headline": "Les réserves françaises de gaz s'épuisent à un rythme sans précédent",
       "highlight": "rythme sans précédent", "sub": f"{GC} · {LE}"}])

t = "Près de 27 térawattheures soutirés en novembre : presque deux fois plus qu'il y a un an."
beat(t, "Près de vingt-sept térawattheures soutirés en novembre... presque deux fois plus qu'il y a un an.",
     scr("2"),
     [{"type": "screen_duo", "a": {"kicker": "SOUTIRÉS · NOV. 2025", "value_to": 14.1, "decimals": 1, "prefix": "", "suffix": " TWh",
        "color": "cyan", "desc": "Même période, un an plus tôt"}, "b_at_word": w(t, "deux"),
       "b": {"kicker": "SOUTIRÉS · NOV. 2026", "value_to": 26.6, "decimals": 1, "prefix": "", "suffix": " TWh", "color": "red",
             "desc": f"{LE} · {GC} : 27,1 TWh"}}])

t = "Les stocks français sont tombés de 86 % à 65 % en quatre semaines."
beat(t, "Les stocks français sont tombés de quatre-vingt-six à soixante-cinq pour cent... en quatre semaines.",
     scr("3"),
     [{"type": "screen_counter", "kicker": "STOCKS DE GAZ · FRANCE", "value_from": 86.4, "value_to": 65.5, "decimals": 1,
       "prefix": "", "suffix": " %", "color": "red", "pill": "AU 1ER DÉCEMBRE 2026", "desc": f"{LE} · {EM}"}])

t = "Alors, va-t-on manquer de gaz cet hiver ?"
beat(t, "Alors... va-t-on manquer de gaz cet hiver ?",
     clip("5"),
     [{"type": "bigtitle", "lines": ["VA-T-ON MANQUER", "DE GAZ CET HIVER ?"], "at_word": 1}])

t = "Cette alerte, je la suis de près sur mon Telegram. Lien en bio."
beat(t, "Cette alerte, je la suis de près sur mon Telegram. Lien en bio.",
     clip("4"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Première raison : l'Europe a démarré l'hiver avec des stocks déjà très bas."
beat(t, "Première raison... l'Europe a démarré l'hiver avec des stocks déjà très bas.",
     scr("6"),
     [{"type": "screen_duo", "a": {"kicker": "UE · 1ER DÉC. 2026", "value_to": 64.5, "decimals": 1, "prefix": "", "suffix": " %",
        "color": "red", "desc": "Taux de remplissage"}, "b_at_word": w(t, "stocks"),
       "b": {"kicker": "MOYENNE 5 ANS", "value_to": 83, "decimals": 0, "prefix": "≈ ", "suffix": " %", "color": "cyan",
             "desc": f"{LE} · {GC} · {EM}"}}])

t = "Deuxième raison : la guerre avec l'Iran. Le gaz liquéfié d'Ormuz se fait rare, tout le monde se l'arrache."
beat(t, "Deuxième raison : la guerre avec l'Iran. Le gaz liquéfié d'Ormuz se fait rare... tout le monde se l'arrache.",
     clip("7"),
     [{"type": "news", "at_word": w(t, "Ormuz"), "left": "GNL · GOLFE", "right": "2 DÉC.", "tag": "ORMUZ",
       "headline": "Un méthanier touché dans le détroit d'Ormuz",
       "highlight": "méthanier touché", "sub": f"UKMTO via {QC} · {GC}"}])

t = "L'Allemagne n'est plus qu'à 51 %, son plus bas depuis 2011."
beat(t, "L'Allemagne n'est plus qu'à cinquante et un pour cent... son plus bas depuis deux mille onze.",
     scr("8"),
     [{"type": "screen_counter", "kicker": "STOCKS DE GAZ · ALLEMAGNE", "value_from": 0, "value_to": 51, "decimals": 0,
       "prefix": "", "suffix": " %", "color": "red", "pill": "PLUS BAS DEPUIS 2011 (SÉRIE AGSI)", "desc": f"{GC} · {LE}"}])

t = "À ce rythme, les réserves seraient vides avant la fin de l'hiver."
beat(t, "À ce rythme, les réserves seraient vides... avant la fin de l'hiver.",
     clip("10"),
     [{"type": "bigtitle", "lines": ["AU RYTHME DE NOVEMBRE", "VIDES FIN FÉVRIER"], "at_word": w(t, "vides")},
      {"type": "source", "text": f"{GC} · calcul sur {LE}"}])

t = "Pour toi, la facture suit déjà : le prix repère du gaz atteint 206 euros le mégawattheure en décembre."
beat(t, "Pour toi, la facture suit déjà... le prix repère du gaz atteint deux cent six euros le mégawattheure en décembre.",
     scr("11"),
     [{"type": "screen_counter", "kicker": "PRIX REPÈRE GAZ · €/MWh TTC", "value_from": 194.9, "value_to": 206.26, "decimals": 2,
       "prefix": "", "suffix": " €", "color": "red", "pill": "+5,8 % · RECORD", "desc": f"{JC} · {CDE} · {EM}"}])

t = "Quatrième hausse d'affilée : environ 16 euros de plus sur la facture du mois."
beat(t, "Quatrième hausse d'affilée... environ seize euros de plus sur la facture du mois.",
     clip("12"),
     [{"type": "bigtitle", "lines": ["≈ +16 €", "SUR LA FACTURE"], "at_word": w(t, "16")},
      {"type": "source", "text": f"{JC} · {EM} · foyer moyen en offre indexée"}])

t = "Paradoxe : ce vendredi, le gaz recule de plus de 4 % sur les marchés."
beat(t, "Paradoxe... ce vendredi, le gaz recule de plus de quatre pour cent sur les marchés.",
     scr("13"),
     [{"type": "screen_counter", "kicker": "GAZ EUROPÉEN (TTF) · €/MWh", "value_from": 81.7, "value_to": 77.7, "decimals": 1,
       "prefix": "", "suffix": " €", "color": "green", "pill": "PLUS BAS DEPUIS DÉBUT OCTOBRE", "desc": f"{TS} · {NQ}"}])

t = "Le gaz liquéfié américain afflue. Mais les stocks, eux, continuent de fondre."
beat(t, "Le gaz liquéfié américain afflue... Mais les stocks, eux, continuent de fondre.",
     clip("14"),
     [{"type": "source", "text": "Investing.com · Finexus · 4 déc. 2026"}])

t = "Prochain rendez-vous : le prix repère de janvier, attendu dans les prochains jours."
beat(t, "Prochain rendez-vous : le prix repère de janvier, attendu dans les prochains jours.",
     clip("15"),
     [{"type": "date", "text": "À SURVEILLER : PRIX REPÈRE DE JANVIER (CRE)", "at_word": 0}])

t = "Alors, simple frayeur, ou hiver sous tension pour ton chauffage ?"
beat(t, "Alors... simple frayeur, ou hiver sous tension pour ton chauffage ?",
     clip("16"),
     [{"type": "bigtitle", "lines": ["SIMPLE FRAYEUR", "OU HIVER TENDU ?"], "at_word": 1}])

t = ("Ta facture se joue sur les marchés bien avant d'arriver chez toi. Sur mon canal Telegram gratuit, je te l'explique à temps : "
     "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées, mes opportunités en temps réel. "
     "Plus de 22 000 personnes y sont déjà. Le lien est en bio.")
say = ("Ta facture se joue sur les marchés bien avant d'arriver chez toi. Sur mon canal Telegram gratuit, je te l'explique à temps : "
       "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées, mes opportunités en temps réel. "
       "Plus de vingt-deux mille personnes y sont déjà... Le lien est en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Gaz : la France vide ses réserves à un rythme record", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "4 décembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum",
        "hook_formula": "chiffre choc", "cta_angle": "Ta facture se joue sur les marchés bien avant d'arriver chez toi",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad",
                  "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://legrandcontinent.eu/fr/2026/12/04/les-reserves-francaises-de-gaz-sepuisent-a-un-rythme-sans-precedent/",
                    "https://lenergeek.com/2026/12/03/gaz-stocks-europeens-hiver-2026-2027/",
                    "https://www.economiematin.fr/prix-gaz-stocks-europeens-factures-hiver-2026",
                    "https://www.jechange.fr/energie/gaz/news/prix-gaz-record-5-8-pourcent-1er-decembre-2026-facture-143-euros",
                    "https://www.connaissancedesenergies.org/afp/france-le-prix-de-reference-du-gaz-augmentera-de-58-en-decembre-regulateur-261109",
                    "https://tass.com/economy/2229495",
                    "https://www.newsquawk.com/headlines/newsquawk-daily-us-opening-news---4th-december-2026",
                    "https://qcintel.com/article/natgas-ttf-off-lows-as-stock-drawdown-offsets-higher-lng-availability-78701.html",
                    "https://www.investing.com/news/commodities-news/european-gas-slides-to-near-2month-lows-on-rising-lng-flood-5066694",
                    "https://api.finexus.net/api/news/events/a8c6b63a-a7a9-45e9-b243-099c98ad07b7/html"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"].split()) for b in B), "mots")
