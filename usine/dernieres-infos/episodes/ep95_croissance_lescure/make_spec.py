import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep95_croissance_lescure'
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

RTR = "Reuters (Boursorama) · 9 déc. 2026"
PM = "Politique Matin · 9 déc. 2026"
BFM = "BFM Business · 9 déc. 2026"
BRS = "AFP (Boursorama) · 9 déc. 2026"
CEN = "Centaure Investissements · 9 déc. 2026"
INS_ = "Insee · 10 nov. 2026 (Mediaterranee)"
INFO = "info.fr · 11 juil. 2026"
PS = "Public Sénat · 11 sept. 2026"

t = "1 % promis, 0,2 % annoncé ce matin : qui va payer la différence ?"
beat(t, "Un pour cent promis... à peine deux dixièmes annoncés ce matin. Qui va payer la différence ?",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "qui"))]},
     [{"type": "date", "text": "MERCREDI 9 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 1},
      {"type": "news", "at_word": 0, "left": "MINISTÈRE DE L'ÉCONOMIE", "right": "9 DÉC. 2026", "tag": "CROISSANCE",
       "headline": "Le gouvernement abaisse sa prévision de croissance : 0,2\u00a0% en 2026, 0,5\u00a0% en 2027",
       "highlight": "0,2\u00a0% en 2026", "sub": f"{RTR} · {PM}"}])

t = "Ce matin, Bercy a encore raboté la croissance française."
beat(t, t, {"shots": [clip("1"), dict(clip("1b"), at_word=w(t, "raboté"))]},
     [{"type": "source", "text": f"France Inter via {PM} · {BFM}"}])

t = "Pour 2026, l'État visait 1 % de croissance. Aujourd'hui, c'est 0,2 %. Cinq fois moins."
beat(t, "Pour deux mille vingt-six, l'État visait un pour cent de croissance... Aujourd'hui, c'est cinq fois moins.",
     scr("2"),
     [{"type": "screen_duo", "a": {"kicker": "PRÉVISION 2026 · AU DÉPART", "value_to": 1, "decimals": 0, "prefix": "", "suffix": " %", "color": "gold", "desc": "puis 0,7 % en juillet, 0,5 % en septembre"},
       "b_at_word": w(t, "Aujourd'hui"), "b": {"kicker": "PRÉVISION 2026 · CE MATIN", "value_to": 0.2, "decimals": 1, "prefix": "", "suffix": " %", "color": "red", "desc": f"{RTR} · {PM}"}}])

t = "Et pour 2027, la prévision est coupée en deux : 0,5 % au lieu de 1 %."
beat(t, "Et pour deux mille vingt-sept ? Coupée en deux... la moitié de ce qui était prévu.",
     scr("3"),
     [{"type": "screen_counter", "kicker": "CROISSANCE PRÉVUE EN 2027", "value_from": 1, "value_to": 0.5, "decimals": 1, "prefix": "", "suffix": " %", "color": "red",
       "pill": "DIVISÉE PAR DEUX", "desc": f"{RTR} · {PM} · {BFM}"}])

t = "Problème : tout le budget 2027 repose sur ce 1 %."
beat(t, "Problème... tout le budget deux mille vingt-sept repose sur ce un pour cent.",
     clip("4"),
     [{"type": "bigtitle", "lines": ["TOUT LE BUDGET", "REPOSE SUR 1 %"], "at_word": w(t, "budget")},
      {"type": "source", "text": f"{PM}"}])

t = "Et ce n'est pas le pire : deux trimestres de recul d'affilée. La France est en récession technique."
beat(t, "Et ce n'est pas le pire... deux trimestres de recul d'affilée. La France est en récession technique.",
     {"shots": [clip("5"), dict(clip("5b"), at_word=w(t, "France"))]},
     [{"type": "bigtitle", "lines": ["RÉCESSION", "TECHNIQUE"], "at_word": w(t, "récession")},
      {"type": "source", "text": f"PIB T3 : −0,1 % · {RTR} · {CEN}"}])

t = "Alors… qui va boucher le trou ?"
beat(t, "Alors... qui va boucher le trou ?", clip("6"),
     [{"type": "bigtitle", "lines": ["QUI VA", "BOUCHER LE TROU ?"], "at_word": 1}])

t = "Ce budget, je le décortique en direct sur mon Telegram. Lien en bio."
beat(t, t.replace("Telegram", "Télégrame"), clip("7"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Moins de croissance, c'est moins de recettes pour l'État. Mais l'objectif reste 5 % de déficit en 2027."
beat(t, "Moins de croissance, c'est moins de recettes pour l'État... Mais l'objectif reste cinq pour cent de déficit en deux mille vingt-sept.",
     scr("8"),
     [{"type": "screen_duo", "a": {"kicker": "DÉFICIT 2026", "value_to": 5.4, "decimals": 1, "prefix": "", "suffix": " %", "color": "red", "desc": "du PIB · jugé « acquis »"},
       "b_at_word": w(t, "objectif"), "b": {"kicker": "OBJECTIF 2027", "value_to": 5, "decimals": 0, "prefix": "", "suffix": " %", "color": "gold", "desc": f"du PIB · {RTR} · {PM}"}}])

t = "Le ministre le jure : cette cible est « intangible »."
beat(t, "Le ministre le jure... cette cible est intangible.",
     clip("9"),
     [{"type": "news", "at_word": 0, "left": "ROLAND LESCURE", "right": "9 DÉC. 2026", "tag": "CITATION",
       "headline": "« Cette cible-là, elle est intangible malgré un environnement macroéconomique dégradé »",
       "highlight": "intangible", "sub": f"{RTR}"}])

t = "Pour la tenir, il faut trouver 3 à 4 milliards d'euros d'efforts en plus."
beat(t, "Pour la tenir, il faut trouver trois à quatre milliards d'euros d'efforts en plus.",
     scr("10"),
     [{"type": "screen_counter", "kicker": "EFFORTS À TROUVER", "value_from": 0, "value_to": 4, "decimals": 0, "prefix": "3 à ", "suffix": " Md€", "color": "red",
       "pill": "POUR TENIR 5 % DE DÉFICIT EN 2027", "desc": f"{RTR}"}])

t = "Et cet après-midi à 16 h 30, le Sénat vote le budget de l'État."
beat(t, "Et cet après-midi, à seize heures trente, le Sénat vote le budget de l'État.",
     {"shots": [clip("11"), dict(clip("11b"), at_word=w(t, "Sénat"))]},
     [{"type": "bigtitle", "lines": ["16 H 30 :", "LE SÉNAT VOTE"], "at_word": w(t, "après-midi")},
      {"type": "source", "text": f"{PM} · 49.3 sur la Sécu mardi : {BRS}"}])

t = "Pour toi, le risque est clair : moins de recettes, c'est des aides rabotées… ou des impôts en plus."
beat(t, "Pour toi, le risque est clair... moins de recettes, c'est des aides rabotées... ou des impôts en plus.",
     {"shots": [clip("12"), dict(clip("12b"), at_word=w(t, "aides"))]},
     [{"type": "bigtitle", "lines": ["TES AIDES", "OU TES IMPÔTS ?"], "at_word": w(t, "aides")}])

t = "Le chômage est déjà à 8,2 % : 150 000 chômeurs de plus en un an."
beat(t, "Le chômage est déjà à plus de huit pour cent... cent cinquante mille chômeurs de plus en un an.",
     scr("13"),
     [{"type": "screen_counter", "kicker": "CHÔMAGE · T3 2026", "value_from": 7.8, "value_to": 8.2, "decimals": 1, "prefix": "", "suffix": " %", "color": "red",
       "pill": "+150 000 CHÔMEURS EN UN AN", "desc": f"{INS_} · {CEN}"}])

t = "Et la France emprunte à 4,47 % sur dix ans, contre 3,18 % pour l'Allemagne."
beat(t, "Et la France emprunte à près de quatre et demi pour cent sur dix ans... contre à peine plus de trois pour l'Allemagne.",
     scr("14"),
     [{"type": "screen_duo", "a": {"kicker": "TAUX À 10 ANS · FRANCE", "value_to": 4.47, "decimals": 2, "prefix": "", "suffix": " %", "color": "red", "desc": "OAT"},
       "b_at_word": w(t, "Allemagne"), "b": {"kicker": "TAUX À 10 ANS · ALLEMAGNE", "value_to": 3.18, "decimals": 2, "prefix": "", "suffix": " %", "color": "gold", "desc": f"Bund · {BRS} · {CEN}"}}])

t = "Alors, simple trou d'air… ou début d'une vraie crise pour ton porte-monnaie ?"
beat(t, "Alors... simple trou d'air... ou début d'une vraie crise pour ton porte-monnaie ?",
     clip("16"),
     [{"type": "bigtitle", "lines": ["TROU D'AIR,", "OU VRAIE CRISE ?"], "at_word": 1}])

t = ("Les chiffres officiels arrivent toujours en retard. Sur mon canal Telegram gratuit, tu les as le jour même : "
     "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. "
     "Plus de 22 000 personnes y sont déjà. Accès gratuit, lien en bio.")
say = ("Les chiffres officiels arrivent toujours en retard... Sur mon canal Télégrame gratuit, tu les as le jour même : "
       "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. "
       "Plus de vingt-deux mille personnes y sont déjà. Accès gratuit, lien en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Croissance divisée par cinq : ce que ça change pour toi", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "9 décembre 2026", "brand": "Invest Family Fr", "hook_type": "headline", "hook_formula": "question directe",
        "cta_angle": "Les chiffres officiels arrivent toujours en retard : sur Telegram tu les as le jour même", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://boursorama.com/actualite-economique/actualites/la-france-revoit-encore-a-la-baisse-sa-prevision-de-croissance-2026-4ee17a7324f8a718aba7b4608fa13417",
                    "https://www.politiquematin.fr/budget-2027-croissance-lescure-prevision-senat",
                    "https://www.titrespresse.com/32251692603/experts-gouvernement-prevision",
                    "https://www.boursorama.com/bourse/actualites/la-bourse-de-paris-en-hausse-avant-la-fed-43835f7db5bdfb29ee726a968d3589d2",
                    "https://www.centaure-investissements.com/quickfi-9-decembre-2026-fed-quart-de-point-de-verite/",
                    "https://www.mediaterranee.com/1022026-chomage-3e-trimestre-2026-82-150-000-chomeurs-de-plus-en-un.html",
                    "https://info.fr/budget-bercy-cherche-3-milliards-economies-recul-croissance/",
                    "https://www.publicsenat.fr/actualites/economie/nous-navons-plus-de-gras-le-gouvernement-divise-par-deux-son-estimation-de-croissance-pour-2026"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats", sum(len(b['say'].split()) for b in B), "mots")
