import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep86_prime_activite'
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


LF = "Légifrance · JO du 5 déc. 2026"
JC = "JeChange · 6 déc. 2026"
MC = "MCE TV (Ouest-France) · 6 déc. 2026"
FE = "France Épargne · 6 déc. 2026"
LB = "LaBanque.org · Cnaf"

# 0 — accroche « question », formule « question directe »
t = "Ta prime d'activité va-t-elle baisser au 1er janvier ?"
beat(t, "Ta prime d'activité va-t-elle baisser au premier janvier ?",
     {"shots": [clip("0")]},
     [{"type": "date", "text": "DIMANCHE 6 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 1},
      {"type": "bigtitle", "lines": ["TA PRIME D'ACTIVITÉ", "VA-T-ELLE BAISSER ?"], "at_word": 1}])

t = "Un décret vient de paraître au Journal officiel. Et il vise ta mutuelle d'entreprise."
beat(t, "Un décret vient de paraître au Journal officiel... Et il vise ta mutuelle d'entreprise.",
     clip("1"),
     [{"type": "news", "at_word": 0, "left": "JOURNAL OFFICIEL · 5 DÉC. 2026", "right": "DÉCRET N° 2026-1129", "tag": "NOUVELLE RÈGLE",
       "headline": "La part de complémentaire santé payée par l'employeur comptera dans le calcul du RSA et de la prime d'activité",
       "highlight": "comptera dans le calcul", "sub": f"{LF} · {JC}"}])

t = "Plus de 4,5 millions de foyers touchent la prime d'activité."
beat(t, "Plus de quatre millions et demi de foyers touchent la prime d'activité.",
     scr("2"),
     [{"type": "screen_counter", "kicker": "FOYERS ALLOCATAIRES", "value_from": 0, "value_to": 4.5, "decimals": 1,
       "prefix": "+ de ", "suffix": " M", "color": "gold", "pill": "PRIME D'ACTIVITÉ", "desc": f"Cnaf via {FE} · {LB}"}])

t = "Jusqu'ici, la mutuelle payée par ton patron ne comptait pas dans tes revenus."
beat(t, "Jusqu'ici, la mutuelle payée par ton patron ne comptait pas dans tes revenus.",
     clip("3"),
     [{"type": "bigtitle", "lines": ["LA PART DU PATRON", "NE COMPTAIT PAS"], "at_word": 2}])

t = "Dès le 1er janvier 2027, elle comptera. Comme la prévoyance et la retraite supplémentaire."
beat(t, "Dès le premier janvier deux mille vingt-sept, elle comptera. Comme la prévoyance et la retraite supplémentaire.",
     clip("4"),
     [{"type": "bigtitle", "lines": ["1ER JANVIER 2027 :", "ELLE COMPTERA"], "at_word": 0},
      {"type": "source", "text": f"{LF} · {FE}"}])

t = "Ton salaire ne bouge pas d'un centime. Alors… combien vas-tu perdre ?"
beat(t, "Ton salaire ne bouge pas d'un centime... Alors... combien vas-tu perdre ?",
     clip("5"),
     [{"type": "bigtitle", "lines": ["COMBIEN", "VAS-TU PERDRE ?"], "at_word": w(t, "combien")}])

t = "Les règles qui touchent ton argent, je les décrypte chaque jour sur mon Telegram. Lien en bio."
beat(t, t, clip("6"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Jusqu'à 40 centimes de prime en moins pour chaque euro payé par ton employeur."
beat(t, "Jusqu'à quarante centimes de prime en moins... pour chaque euro payé par ton employeur.",
     scr("7"),
     [{"type": "screen_counter", "kicker": "PRIME D'ACTIVITÉ PERDUE", "value_from": 0, "value_to": 40, "decimals": 0,
       "prefix": "−", "suffix": " cts", "color": "red", "pill": "PAR EURO DE MUTUELLE PATRONALE", "desc": f"{JC} · {MC} · {FE}"}])

t = "Exemple : avec 40 € de mutuelle payés chaque mois par ton employeur, tu perds 16 € de prime par mois."
beat(t, "Exemple... avec quarante euros de mutuelle payés chaque mois par ton employeur, tu perds seize euros de prime par mois.",
     {"screen": True, "under": {"shots": [clip("8"), dict(clip("8b"), at_word=w(t, "perds"))]}},
     [{"type": "screen_duo",
       "a": {"kicker": "MUTUELLE PATRONALE / MOIS", "value_to": 40, "decimals": 0, "prefix": "", "suffix": " €", "color": "gold",
             "desc": "exemple de calcul"},
       "b_at_word": w(t, "perds"),
       "b": {"kicker": "PRIME EN MOINS / MOIS", "value_to": 16.06, "decimals": 2, "prefix": "−", "suffix": " €", "color": "red",
             "desc": f"{JC} · {FE}"}}])

t = "Sur un an, près de 200 € envolés."
beat(t, "Sur un an... près de deux cents euros envolés.",
     scr("9"),
     [{"type": "screen_counter", "kicker": "PERTE SUR UN AN", "value_from": 0, "value_to": 193, "decimals": 0,
       "prefix": "−", "suffix": " €", "color": "red", "pill": "EXEMPLE : 600 € DE REVENUS PAR MOIS", "desc": f"{JC} · {FE}"}])

t = "Dans la tranche du bonus individuel, la perte tombe à 16 centimes par euro."
beat(t, "Dans la tranche du bonus individuel, la perte tombe à seize centimes par euro.",
     scr("10"),
     [{"type": "screen_duo",
       "a": {"kicker": "HORS BONUS", "value_to": 40, "decimals": 0, "prefix": "−", "suffix": " cts", "color": "red",
             "desc": "par euro de mutuelle patronale"},
       "b_at_word": w(t, "tombe"),
       "b": {"kicker": "TRANCHE DU BONUS", "value_to": 16, "decimals": 0, "prefix": "−", "suffix": " cts", "color": "gold",
             "desc": f"revenus de 738 à 1 726 € · {JC} · {MC}"}}])

t = "Et le gouvernement n'a publié aucun chiffre : ni le nombre de foyers touchés, ni l'économie attendue."
beat(t, "Et le gouvernement n'a publié aucun chiffre... ni le nombre de foyers touchés, ni l'économie attendue.",
     clip("11"),
     [{"type": "bigtitle", "lines": ["FOYERS TOUCHÉS ?", "AUCUN CHIFFRE"], "at_word": w(t, "aucun")},
      {"type": "source", "text": f"{JC} · {FE}"}])

t = "Qui est épargné ? Les indépendants, et les salariés dispensés de mutuelle collective."
beat(t, "Qui est épargné ?... Les indépendants, et les salariés dispensés de mutuelle collective.",
     clip("12"),
     [{"type": "bigtitle", "lines": ["ÉPARGNÉS :", "LES INDÉPENDANTS"], "at_word": w(t, "indépendants")},
      {"type": "source", "text": JC}])

t = "Le premier vrai test arrivera avec ta déclaration trimestrielle de mars 2027."
beat(t, "Le premier vrai test arrivera avec ta déclaration trimestrielle de mars deux mille vingt-sept.",
     clip("13"),
     [{"type": "date", "text": "MARS 2027 : 1RE DÉCLARATION CONCERNÉE", "at_word": w(t, "déclaration")}])

t = "Et dès mai, c'est un trimestre complet qui sera calculé avec la nouvelle règle."
beat(t, "Et dès mai, c'est un trimestre complet qui sera calculé avec la nouvelle règle.",
     clip("14"),
     [{"type": "bigtitle", "lines": ["DÈS MAI 2027 :", "TOUT LE TRIMESTRE"], "at_word": 1},
      {"type": "source", "text": f"{JC} · {MC}"}])

t = "Et toi : simple coup de rabot, ou vrai coup dur pour les petits salaires ?"
beat(t, "Et toi... simple coup de rabot, ou vrai coup dur pour les petits salaires ?",
     clip("15"),
     [{"type": "bigtitle", "lines": ["COUP DE RABOT", "OU COUP DUR ?"], "at_word": 3}])

t = ("Les règles changent sans bruit, souvent un samedi au Journal officiel. Sur mon Telegram gratuit, je te les traduis avant qu'elles touchent ton compte : "
     "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Le lien est en bio.")
say = ("Les règles changent sans bruit... souvent un samedi, au Journal officiel. Sur mon Telegram gratuit, je te les traduis avant qu'elles touchent ton compte : "
       "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de vingt-deux mille personnes y sont déjà... Le lien est en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Prime d'activité : ce qui change pour toi", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "6 décembre 2026", "brand": "Invest Family Fr", "hook_type": "question",
        "hook_formula": "question directe", "cta_angle": "Les règles changent sans bruit : je te les traduis avant qu'elles touchent ton compte",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad",
                  "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055194799",
                    "https://www.jechange.fr/banques/news/prime-activite-rsa-mutuelle-employeur-revenu-janvier-2027-decret",
                    "https://mcetv.ouest-france.fr/2026/mutuelle-employeur-prime-activite-rsa-revenu-2027/",
                    "https://www.france-epargne.fr/news/prime-dactivite-et-rsa-la-mutuelle-payee-par-lemployeur-comptera-comme-un-revenu-des-2027",
                    "https://labanque.org/actualites/prime-activite-nouveau-calcul-baisse",
                    "https://www.aefinfo.fr/depeche/758286-rsa-et-prime-dactivite-un-decret-integre-dans-le-calcul-les-cotisations-employeurs-pour-les-garanties-collectives"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.")
