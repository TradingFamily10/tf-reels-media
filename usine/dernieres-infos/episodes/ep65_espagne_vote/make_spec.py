import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep65_espagne_vote'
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
AE = "Admirals · 27 nov. 2026"
AF = "Admirals (FR) · 27 nov. 2026"
RT = "The Rio Times · 29 nov. 2026"
NTD = "NTD · 29 nov. 2026"

# 0 — accroche (bignum, formule « compte à rebours »)
t = "Ce soir à 20 h, l'Espagne vote. Et 10 fois sur 11, la Bourse de Madrid a reculé le lendemain."
beat(t, "Ce soir à vingt heures, l'Espagne vote... Et dix fois sur onze, la Bourse de Madrid a reculé le lendemain.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "10"))]},
     [{"type": "hook_bignum", "value_to": 10, "prefix": "", "suffix": " / 11", "unit": "ÉLECTIONS DEPUIS 1993", "label": "L'Ibex 35 a reculé le lendemain du vote",
       "logos": ["SAN", "BBVA"], "reveal_at_word": w(t, "Bourse"), "count_dur": 1.1}])

t = "Et ce n'est pas le pire : ce vote peut mettre fin à huit ans de Pedro Sánchez au pouvoir."
beat(t, "Et ce n'est pas le pire... ce vote peut mettre fin à huit ans de Pedro Sanchez au pouvoir.",
     clip("1"),
     [{"type": "bigtitle", "lines": ["8 ANS DE SÁNCHEZ", "EN JEU CE SOIR"], "at_word": w(t, "fin")},
      {"type": "date", "text": "Dimanche 29 novembre 2026 · Madrid", "until_beat": 1},
      {"type": "source", "text": f"Législatives anticipées · {NTD} · {RT}"}])

t = "Dans le dernier sondage 40dB, la droite mène : 31,8 % pour le Parti populaire, 30,9 % pour les socialistes."
beat(t, "Dans le dernier sondage, la droite mène... près de trente-deux pour cent pour le Parti populaire, près de trente-et-un pour les socialistes.",
     scr("3"),
     [{"type": "screen_duo",
       "a": {"kicker": "PARTI POPULAIRE (PP)", "value_to": 31.8, "decimals": 1, "prefix": "", "suffix": " %", "color": "gold",
             "desc": "127 à 136 sièges · Vox 17,3 %"},
       "b_at_word": w(t, "30,9"),
       "b": {"kicker": "SOCIALISTES (PSOE)", "value_to": 30.9, "decimals": 1, "prefix": "", "suffix": " %", "color": "red",
             "desc": f"116 à 127 sièges · sondage 40dB · {AE}"}}])

t = "Mais pour gouverner, il faut 176 sièges sur 350. Aucun parti ne les a seul."
beat(t, "Mais pour gouverner, il faut cent soixante-seize sièges sur trois cent cinquante... Aucun parti ne les a seul.",
     scr("4"),
     [{"type": "screen_counter", "kicker": "CONGRÈS · 350 SIÈGES", "value_from": 0, "value_to": 176, "decimals": 0,
       "prefix": "", "suffix": "", "color": "gold", "pill": "LA MAJORITÉ ABSOLUE",
       "desc": f"Aucun parti seul au-dessus dans les sondages · {AE} · {AF}"}])

t = "Alors, qui va vraiment tenir Madrid ?"
beat(t, "Alors... qui va vraiment tenir Madrid ?",
     clip("5"),
     [{"type": "bigtitle", "lines": ["ALORS, QUI VA", "TENIR MADRID ?"], "at_word": 1}])

t = "Les résultats de ce soir, je les commente en direct sur mon Telegram. Lien en bio."
beat(t, "Les résultats de ce soir, je les commente en direct sur mon Telegram. Lien en bio.",
     clip("6"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Sur les marchés de prédiction, Alberto Núñez Feijóo est donné Premier ministre à 90 %."
beat(t, "Sur les marchés de prédiction, Alberto Nunez Feijoo est donné Premier ministre... à neuf chances sur dix.",
     scr("7"),
     [{"type": "screen_gauge", "kicker": "FEIJÓO (PP) PREMIER MINISTRE ?", "pill": "90,5 % SUR POLYMARKET",
       "desc": f"Sánchez 8,6 % · Kalshi : 89 % · 29 nov., 7 h 04 · {RT}"}])

t = "Avec Vox, le bloc de droite viserait environ 190 sièges. De quoi former une majorité."
beat(t, "Avec Vox, le bloc de droite viserait environ cent quatre-vingt-dix sièges... De quoi former une majorité.",
     scr("8"),
     [{"type": "screen_counter", "kicker": "PP + VOX · PROJECTIONS", "value_from": 150, "value_to": 190, "decimals": 0,
       "prefix": "≈ ", "suffix": " SIÈGES", "color": "gold", "pill": "MAJORITÉ À 176",
       "desc": f"Sondages 40dB et Sigma Dos · {NTD} · ≈ 191 selon {RT}"}])

t = "Premières concernées : les banques. Santander, BBVA... leur taxe sur les profits pourrait être revue en cas d'alternance."
beat(t, "Premières concernées... les banques. Santander, B.B.V.A.... leur taxe sur les profits pourrait être revue en cas d'alternance.",
     scr("9"),
     [{"type": "screen_logos", "kicker": "BANQUES", "value_from": 0, "value_to": 2, "decimals": 0,
       "prefix": "", "suffix": " GÉANTS", "color": "gold", "pill": "TAXE EXCEPTIONNELLE EN JEU",
       "keys": ["SAN", "BBVA"], "desc": f"Revue possible si changement de gouvernement, selon Jefferies · {AE}"}])

t = "Iberdrola aussi est surveillée : l'avenir du nucléaire espagnol se joue dans ce vote."
beat(t, "Iberdrola aussi est surveillée... l'avenir du nucléaire espagnol se joue dans ce vote.",
     clip("10"),
     [{"type": "stock", "key": "IBE", "name": "Iberdrola", "sub": "Services publics · nucléaire & renouvelables", "pct": "À SUIVRE",
       "at_word": w(t, "Iberdrola")},
      {"type": "source", "text": f"Prolonger le nucléaire, favorable à certains services publics selon RBC · {AE}"}])

t = "Mais le vrai danger, c'est le blocage : sans majorité, la prime de risque espagnole peut grimper."
beat(t, "Mais le vrai danger, c'est le blocage... sans majorité, la prime de risque espagnole peut grimper.",
     clip("11"),
     [{"type": "news", "at_word": w(t, "blocage"), "left": "ESPAGNE · DETTE", "right": "27 NOV.", "tag": "SCÉNARIO À RISQUE",
       "headline": "Parlement sans majorité : budget 2027 déjà prorogé, et une prime de risque qui pourrait s'élargir",
       "highlight": "prime de risque", "sub": f"Investing.com via {AE} · {AF}"}])

t = "Le taux d'emprunt espagnol à 10 ans est déjà à 3,86 %."
beat(t, "Le taux d'emprunt espagnol à dix ans est déjà... à près de quatre pour cent.",
     scr("12"),
     [{"type": "screen_counter", "kicker": "ESPAGNE · TAUX À 10 ANS", "value_from": 3.0, "value_to": 3.86, "decimals": 2,
       "prefix": "", "suffix": " %", "color": "red", "pill": "VEN. 27 NOV. · 9 H 31",
       "desc": f"3,864 % (Pressdigital via {AE}) · 3,88 % le 26 nov. · {AF}"}])

t = "Prochain rendez-vous : 20 h ce soir pour les premières estimations, puis demain 9 h, l'ouverture de l'Ibex 35."
beat(t, "Prochain rendez-vous... vingt heures ce soir pour les premières estimations, puis demain neuf heures, l'ouverture de l'Ibex trente-cinq.",
     clip("13"),
     [{"type": "news", "at_word": w(t, "rendez-vous"), "left": "AGENDA · ESPAGNE", "right": "DIM. 20 H · LUN. 9 H", "tag": "À SURVEILLER",
       "headline": "Fermeture des bureaux à 20 h, majorité des voix dépouillées vers 22 h 30, puis première réaction de l'Ibex 35 lundi",
       "highlight": "Ibex 35 lundi", "sub": f"Heure de Paris · {AE}"}])

t = "Et toi : l'Espagne va-t-elle basculer à droite ce soir ? Dis-le en commentaire."
beat(t, "Et toi... l'Espagne va-t-elle basculer à droite ce soir ? Dis-le en commentaire.",
     clip("14"),
     [{"type": "bigtitle", "lines": ["L'ESPAGNE VA-T-ELLE", "BASCULER CE SOIR ?"], "at_word": 2}])

t = "Ce soir, pendant que l'Espagne dépouille, ma famille sur Telegram aura l'analyse en premier. Sur ce canal gratuit : l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Le lien est en bio."
beat(t, "Ce soir, pendant que l'Espagne dépouille, ma famille sur Telegram aura l'analyse en premier... Sur ce canal gratuit : l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. Plus de vingt-deux mille personnes y sont déjà... Le lien est en bio.",
     {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Espagne : le résultat décrypté dès ce soir", "imgs": ["tg_38e4f34b.jpg", "tg_4b2fa9a8.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "29 novembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum",
        "hook_formula": "compte à rebours", "cta_angle": "Ce soir, pendant que l'Espagne dépouille, ma famille sur Telegram aura l'analyse en premier", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad", "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://admiralmarkets.com/analytics/traders-blog/spain-election-29-november-2026-markets-ibex-35",
                    "https://admiralmarkets.com/fr/analyses/actualite-marches/bourse-lundi-30-novembre-2026-apercu-week-end",
                    "https://www.riotimesonline.com/spain-election-2026/",
                    "https://www.ntd.com/spain-votes-in-snap-election-that-could-end-sanchezs-8-years-in-power_1188015.html"],
        "broll_credits": "broll/credits.json", "beats": B}
DROP = {7, 9}
spec["beats"] = [b for i, b in enumerate(B) if i not in DROP]
B = spec["beats"]
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "chars")
