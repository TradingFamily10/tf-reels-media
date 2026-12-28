import json, sys
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep71_bce_compte_rebours'
D = f'/home/claude/kit/episodes/{EP}'
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
try: CX = json.load(open(f'{D}/cx.json'))
except Exception: CX = {}
SS = CX.pop('_ss', {}) if isinstance(CX.get('_ss'), dict) else {}
def clip(n, ss=None, cx=None):
    return {"clip": f"{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def beat(text, say, bg, overlays, **kw):
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return b
MC = "MondialChange · 30 nov. 2026"
ADM = "Admirals · fin nov. 2026"
TE = "Eurostat, via Trading Economics"
FTR = "France Transactions · 4 nov. 2026"
BOU = "Reuters, via Boursorama · 30 nov. 2026"
BOU1 = "Reuters, via Boursorama · 1er déc. 2026"
PIQ = "S&P Global, via PiQ Markets · 1er déc. 2026"
ZB = "Reuters, via Zonebourse · 30 nov. 2026"

t = "Dans 16 jours, la BCE peut relever ses taux. Pour la troisième fois cette année."
beat(t, "Dans seize jours, la B.C.E. peut relever ses taux... Pour la troisième fois cette année.",
     {"shots": [clip("b0"), {**clip("b0b"), "at_word": w(t, "troisième")}]},
     [{"type": "date", "text": "MARDI 1ER DÉCEMBRE 2026 · J-16", "until_beat": 0},
      {"type": "news", "at_word": 0, "left": "ZONE EURO · BANQUE CENTRALE", "right": "17 DÉC.", "tag": "BCE",
       "headline": "Les marchés voient la BCE relever son taux de dépôt le 17 décembre",
       "highlight": "relever son taux de dépôt", "sub": f"{MC} · {ADM}"}])

t = "Sur les marchés, la probabilité dépasse 90 %."
beat(t, "Sur les marchés, la probabilité dépasse quatre-vingt-dix pour cent.",
     scr("b1"),
     [{"type": "screen_gauge", "kicker": "HAUSSE DE TAUX LE 17/12 ?", "pill": "PROBABILITÉ : PLUS DE 90 %",
       "desc": f"Marchés monétaires · {MC} · {ADM}"}])

t = "Et ce n'est pas un hasard : l'inflation de la zone euro a grimpé à 4 % en octobre."
beat(t, "Et ce n'est pas un hasard... l'inflation de la zone euro a grimpé à quatre pour cent en octobre.",
     scr("b2"),
     [{"type": "screen_counter", "kicker": "ZONE EURO · OCTOBRE", "value_from": 0, "value_to": 4.0, "decimals": 1,
       "prefix": "", "suffix": " %", "color": "red", "pill": "3,8 % EN SEPTEMBRE",
       "desc": f"Objectif de la BCE : 2 % · {TE} · {FTR}"}])

t = "L'énergie, elle, flambe de plus de 20 % sur un an."
beat(t, "L'énergie, elle, flambe de plus de vingt pour cent sur un an.",
     scr("b3"),
     [{"type": "screen_counter", "kicker": "ÉNERGIE · ZONE EURO · OCTOBRE", "value_from": 0, "value_to": 21.0, "decimals": 0,
       "prefix": "+", "suffix": " %", "color": "red", "pill": "SUR UN AN",
       "desc": f"+20,8 % à +21 % selon les sources · {TE} · {FTR}"}])

t = "En cause : le choc pétrolier au Moyen-Orient et les tensions autour d'Ormuz."
beat(t, "En cause... le choc pétrolier au Moyen-Orient, et les tensions autour d'Ormuz.",
     {"shots": [clip("b4"), {**clip("b4b"), "at_word": w(t, "tensions")}]},
     [{"type": "bigtitle", "lines": ["CHOC PÉTROLIER", "AU MOYEN-ORIENT"], "at_word": 2},
      {"type": "source", "text": f"Renchérissement du pétrole et tensions géopolitiques · {FTR} · {ADM}"}])

t = "Le taux de dépôt est déjà à 2,50 %, après deux hausses en juin et en septembre."
beat(t, "Le taux de dépôt est déjà à deux et demi pour cent... après deux hausses, en juin et en septembre.",
     scr("b5"),
     [{"type": "screen_duo", "a": {"kicker": "TAUX DE DÉPÔT BCE", "value_to": 2.5, "decimals": 2, "prefix": "", "suffix": " %",
       "color": "gold", "desc": f"Inchangé depuis le 29 octobre · {ADM} · {MC}"},
       "b_at_word": w(t, "deux"),
       "b": {"kicker": "HAUSSES EN 2026", "value_to": 2, "decimals": 0, "prefix": "", "suffix": "", "color": "gold",
             "desc": f"Juin et septembre · {BOU}"}}])

t = "Alors, pourquoi la BCE voudrait-elle encore serrer la vis ?"
beat(t, "Alors... pourquoi la B.C.E. voudrait-elle encore serrer la vis ?",
     clip("b6"),
     [{"type": "bigtitle", "lines": ["POURQUOI SERRER", "ENCORE LA VIS ?"], "at_word": 1}])

t = "Le 17, je suivrai la décision en direct sur mon Telegram. Lien en bio."
beat(t, "Le dix-sept, je suivrai la décision en direct sur mon Telegram. Lien en bio.",
     clip("b7"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Parce que l'économie tient mieux que prévu."
beat(t, "Parce que l'économie... tient mieux que prévu.",
     clip("b8"),
     [{"type": "bigtitle", "lines": ["L'ÉCONOMIE TIENT", "MIEUX QUE PRÉVU"], "at_word": 1}])

t = "Ce matin, l'industrie de la zone euro affiche sa plus forte croissance depuis quatre ans et demi."
beat(t, "Ce matin, l'industrie de la zone euro affiche sa plus forte croissance depuis quatre ans et demi.",
     scr("b9"),
     [{"type": "screen_counter", "kicker": "PMI INDUSTRIE · NOVEMBRE", "value_from": 50, "value_to": 53.0, "decimals": 1,
       "prefix": "", "suffix": "", "color": "green", "pill": "PLUS HAUT DEPUIS 54 MOIS",
       "desc": f"52,7 en octobre · au-dessus de 50 = croissance · {PIQ} · {BOU1}"}])

t = "Et hier, Christine Lagarde l'a dit : la croissance 2026 devrait dépasser ses prévisions."
beat(t, "Et hier, Christine Lagarde l'a dit... la croissance deux mille vingt-six devrait dépasser ses prévisions.",
     clip("b10"),
     [{"type": "news", "at_word": 2, "left": "FRANCFORT · BCE", "right": "30 NOV.", "tag": "CITATION",
       "headline": "« La croissance en 2026 devrait être supérieure à nos prévisions de septembre »",
       "highlight": "supérieure à nos prévisions", "sub": f"Christine Lagarde · {BOU}"}])

t = "Mais un pays fait tache : la France, seule en contraction, à 47,6."
beat(t, "Mais un pays fait tache... la France, seule en contraction.",
     scr("b11"),
     [{"type": "screen_duo", "a": {"kicker": "PMI INDUSTRIE · ZONE EURO", "value_to": 53.0, "decimals": 1, "prefix": "", "suffix": "",
       "color": "green", "desc": "7 pays sur 8 en expansion"},
       "b_at_word": w(t, "France"),
       "b": {"kicker": "PMI INDUSTRIE · FRANCE", "value_to": 47.6, "decimals": 1, "prefix": "", "suffix": "", "color": "red",
             "desc": f"Plus bas depuis février 2025 · {PIQ}"}}])

t = "Côté prix, ça respire un peu : 3,2 % en France en novembre, 4,1 % en Espagne."
beat(t, "Côté prix, ça respire un peu... un peu plus de trois pour cent en France en novembre, un peu plus de quatre en Espagne.",
     scr("b12"),
     [{"type": "screen_duo", "a": {"kicker": "INFLATION · FRANCE · NOV.", "value_to": 3.2, "decimals": 1, "prefix": "", "suffix": " %",
       "color": "gold", "desc": "3,7 % en octobre"},
       "b_at_word": w(t, "4,1"),
       "b": {"kicker": "INFLATION · ESPAGNE · NOV.", "value_to": 4.1, "decimals": 1, "prefix": "", "suffix": " %", "color": "gold",
             "desc": f"4,9 % en octobre · {MC} · {ADM}"}}])

t = "Le dilemme : monter les taux, c'est souvent un crédit plus cher… pour une France qui freine déjà."
beat(t, "Le dilemme... monter les taux, c'est souvent un crédit plus cher, pour une France qui freine déjà.",
     {"shots": [clip("b14"), {**clip("b14b"), "at_word": w(t, "France")}]},
     [{"type": "bigtitle", "lines": ["LE DILEMME", "DE LA BCE"], "at_word": 0}])

t = "Rendez-vous jeudi 17 décembre, nouvelles prévisions à la clé."
beat(t, "Rendez-vous jeudi dix-sept décembre... nouvelles prévisions à la clé.",
     clip("b15"),
     [{"type": "date", "text": "JEUDI 17 DÉCEMBRE · 14H15 · DÉCISION DE LA BCE", "at_word": 0},
      {"type": "source", "text": f"Nouvelles projections de la BCE · {ADM} · {MC}"}])

t = "Alors, la BCE doit-elle frapper encore… ou épargner une France qui ralentit ? Dis-le en commentaire."
beat(t, "Alors... la B.C.E. doit-elle frapper encore, ou épargner une France qui ralentit ? Dis-le en commentaire.",
     clip("b16"),
     [{"type": "bigtitle", "lines": ["FRAPPER ENCORE", "OU ÉPARGNER ?"], "at_word": 1}])

t = ("Chaque matin, je fais le tri dans le bruit pour toi. Sur mon Telegram gratuit, plus de 22 000 personnes ont l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées et mes opportunités en temps réel. Lien en bio.")
beat(t, ("Chaque matin, je fais le tri dans le bruit pour toi... Sur mon Telegram gratuit, plus de vingt-deux mille personnes ont l'actu géopolitique et financière décortiquée, "
         "mes analyses d'actions détaillées, et mes opportunités en temps réel. Lien en bio."),
     {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "BCE, inflation, taux : le tri du matin est en ligne", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "1er décembre 2026", "brand": "Invest Family Fr", "hook_type": "headline",
        "hook_formula": "compte à rebours", "cta_angle": "Chaque matin, je fais le tri dans le bruit pour toi",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad",
                  "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://www.mondialchange.com/fr/blog/inflation-ralentissement-france-espagne-decision-bce",
                    "https://admiralmarkets.com/analytics/traders-blog/eurozone-inflation-november-2026-flash-preview",
                    "https://tradingeconomics.com/euro-area/inflation-cpi",
                    "https://www.francetransactions.com/actus/news-finances/inflation-en-zone-euro-octobre-2026.html",
                    "https://www.boursorama.com/actualite-economique/actualites/bce-la-croissance-de-la-zone-euro-devrait-depasser-les-previsions-en-2026-dit-lagarde-cfee085620811d66f1bb7db9d533a1d1",
                    "https://www.boursorama.com/bourse/actualites/hausse-prudente-en-vue-en-europe-avant-l-audition-du-patron-de-nvidia-actualise-eb8281004b5c20c6a7c134ba00a9a604",
                    "https://piqmarkets.com/story/euro-zone-factory-pmi-hits-54-month-high-of-53-0-in-november",
                    "https://www.zonebourse.com/actualite-bourse/la-inflation-allemande-ralentit-legerement-en-novembre-sous-la-effet-de-la-baisse-des-prix-de-la--ce7851dede8cf626"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats", sum(len(b["say"].split()) for b in B), "mots")
