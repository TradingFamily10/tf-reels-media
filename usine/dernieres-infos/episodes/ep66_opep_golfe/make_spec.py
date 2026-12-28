import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep66_opep_golfe'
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
    c = {"clip": f"b{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
    if n in INS: c["inset"] = INS[n]
    return c
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def beat(text, say, bg, overlays, **kw):
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return b
BLO = "Bloomberg, via urgent.news · 29 nov. 2026"
REU = "Reuters, via Business Recorder · 28 nov. 2026"
POL = "political.org · DiscoveryAlert · 29 nov. 2026"
DA = "DiscoveryAlert (Reuters) · 29 nov. 2026"

t = "Ce n'est pas l'OPEP qui a fait plonger le pétrole. C'est le retour des tankers du Golfe."
beat(t, "Ce n'est pas l'OPEP qui a fait plonger le pétrole... C'est le retour des tankers du Golfe.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "C'est"))]},
     [{"type": "date", "text": "Dimanche 29 novembre 2026 · OPEP+", "until_beat": 0},
      {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["PÉTROLE : LE VRAI", "COUPABLE DE LA CHUTE", "OPEP+ · DIM. 29/11"]}])

t = "Le plus fou : le Brent a perdu près de 20 % en un mois. En pleine guerre avec l'Iran."
beat(t, "Le plus fou... le Brent a perdu près de vingt pour cent en un mois. En pleine guerre avec l'Iran.", clip("1"),
     [{"type": "bigtitle", "lines": ["−20 % EN UN MOIS", "EN PLEINE GUERRE"], "at_word": w(t, "Brent")},
      {"type": "source", "text": DA}])

t = "Fin octobre, il frôlait 118 dollars le baril."
beat(t, "Fin octobre, il frôlait cent dix-huit dollars le baril.", scr("2"),
     [{"type": "screen_counter", "kicker": "BRENT · PIC DE FIN OCTOBRE", "value_from": 90, "value_to": 118, "decimals": 0, "prefix": "≈ ", "suffix": " $",
       "color": "gold", "pill": "GUERRE AVEC L'IRAN", "desc": DA}])

t = "Vendredi soir, il a clôturé à 95 dollars. Le WTI américain, à 83."
beat(t, "Vendredi soir, il a clôturé à quatre-vingt-quinze dollars... Le W.T.I. américain, à quatre-vingt-trois.", scr("14"),
     [{"type": "screen_duo", "a": {"kicker": "BRENT · CLÔTURE VEN. 27/11", "value_to": 95.44, "decimals": 2, "prefix": "", "suffix": " $", "color": "red", "desc": "−1,13 $ sur la séance"},
       "b_at_word": w(t, "WTI"), "b": {"kicker": "WTI · CLÔTURE VEN. 27/11", "value_to": 83.08, "decimals": 2, "prefix": "", "suffix": " $", "color": "red", "desc": POL}}])

t = "Selon Bloomberg, les exportateurs du Golfe ont retrouvé leurs livraisons d'avant-guerre."
beat(t, "Selon Bloomberg, les exportateurs du Golfe ont retrouvé leurs livraisons d'avant-guerre.", clip("4"),
     [{"type": "news", "at_word": w(t, "exportateurs"), "left": "GOLFE PERSIQUE · PÉTROLE", "right": "29 NOV.", "tag": "RETOUR",
       "headline": "Les exportateurs du Golfe ont rétabli leurs livraisons de brut aux niveaux d'avant-guerre",
       "highlight": "niveaux d'avant-guerre", "sub": BLO}])

t = "Résultat : cet après-midi, l'OPEP+ se réunit… et ne devrait rien changer."
beat(t, "Résultat... cet après-midi, l'OPEP plus se réunit... et ne devrait rien changer.", clip("6"),
     [{"type": "bigtitle", "lines": ["OPEP+ AUJOURD'HUI", "RIEN NE BOUGE ?"], "at_word": w(t, "après-midi")}])

t = "Accord de principe selon trois sources : quotas inchangés jusqu'à fin mars 2027."
beat(t, "Accord de principe selon trois sources : quotas inchangés jusqu'à fin mars deux mille vingt-sept.", clip("5"),
     [{"type": "news", "at_word": 0, "left": "OPEP+ · RÉUNION DU 29/11", "right": "T1 2027", "tag": "ACCORD",
       "headline": "Accord de principe pour garder les objectifs de production inchangés au 1er trimestre 2027",
       "highlight": "inchangés", "sub": "Trois sources · " + REU}])

t = "Alors, pourquoi le cartel laisse filer les prix ?"
beat(t, "Alors... pourquoi le cartel laisse filer les prix ?", clip("7"),
     [{"type": "bigtitle", "lines": ["POURQUOI IL LAISSE", "FILER LES PRIX ?"], "at_word": 1}])

t = "Le communiqué de ce soir, je le décortique en direct sur mon Telegram. Lien en bio."
beat(t, "Le communiqué de ce soir, je le décortique en direct sur mon Telegram. Lien en bio.", clip("8"),
     [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Première raison : la plupart des membres pompent déjà presque à pleine capacité."
beat(t, "Première raison... la plupart des membres pompent déjà presque à pleine capacité.", clip("9"),
     [{"type": "bigtitle", "lines": ["DÉJÀ PRESQUE", "À PLEINE CAPACITÉ"], "at_word": w(t, "pompent")},
      {"type": "source", "text": BLO}])

t = "Deuxième raison : la guerre des quotas. L'Irak est évalué à 4,9 millions de barils par jour. Il en réclame près de 6."
beat(t, "Deuxième raison... la guerre des quotas. L'Irak est évalué à près de cinq millions de barils par jour... Il en réclame près de six.", scr("10"),
     [{"type": "screen_duo", "a": {"kicker": "IRAK · CAPACITÉ ÉVALUÉE", "value_to": 4.9, "decimals": 1, "prefix": "", "suffix": " M b/j", "color": "red", "desc": "Revue de capacité OPEP+ (préliminaire)"},
       "b_at_word": w(t, "réclame"), "b": {"kicker": "IRAK · CE QUE BAGDAD VEUT", "value_to": 6, "decimals": 0, "prefix": "≈ ", "suffix": " M b/j", "color": "gold", "desc": REU + " · " + DA}}])

t = "Et pour 2027, Rystad Energy voit un excédent mondial de 5 millions de barils par jour."
beat(t, "Et pour deux mille vingt-sept, Rystad Energy voit un excédent mondial de cinq millions de barils par jour.", scr("15"),
     [{"type": "screen_counter", "kicker": "EXCÉDENT MONDIAL ATTENDU EN 2027", "value_from": 0, "value_to": 5, "decimals": 0, "prefix": "≈ ", "suffix": " M b/j",
       "color": "red", "pill": "≈ 5 % DE LA DEMANDE", "desc": "Prévision Rystad Energy · " + REU}])

t = "TotalEnergies, Exxon, Shell, Aramco : tous exposés au prix du baril."
beat(t, "TotalEnergies, Exxon, Shell, Aramco : tous exposés au prix du baril.", clip("13"),
     [{"type": "tickers", "title": "LES MAJORS DU PÉTROLE", "rows": [
        {"key": "TTE", "name": "TotalEnergies", "pct": "", "up": True, "at_word": 0},
        {"key": "XOM", "name": "ExxonMobil", "pct": "", "up": True, "at_word": w(t, "Exxon")},
        {"key": "SHEL", "name": "Shell", "pct": "", "up": True, "at_word": w(t, "Shell")},
        {"key": "ARAMCO", "name": "Saudi Aramco", "pct": "", "up": True, "at_word": w(t, "Aramco")}]}])

t = "Verdict officiel ce soir. Réaction du baril lundi matin."
beat(t, "Verdict officiel ce soir... Réaction du baril lundi matin.", clip("0b", ss=6),
     [{"type": "date", "text": "Ce soir : communiqué OPEP+ · lundi 30/11 : réaction du baril", "at_word": 0}])

t = "Et toi, cet hiver, c'est l'excédent ou la guerre qui gagne ? Dis-le en commentaire."
beat(t, "Et toi, cet hiver, c'est l'excédent... ou la guerre qui gagne ? Dis-le en commentaire.", clip("16"),
     [{"type": "bigtitle", "lines": ["EXCÉDENT", "OU GUERRE ?"], "at_word": w(t, "excédent")}])

t = ("Pendant que les gros titres parlent de guerre, le vrai mouvement se jouait ailleurs. Sur mon Telegram gratuit : "
     "l'actu géopolitique et financière décortiquée, des analyses d'actions détaillées et des opportunités en temps réel. Plus de 22 000 personnes y sont déjà. Le lien est en bio.")
s = ("Pendant que les gros titres parlent de guerre... le vrai mouvement se jouait ailleurs. Sur mon Telegram gratuit : "
     "l'actu géopolitique et financière décortiquée, des analyses d'actions détaillées et des opportunités en temps réel. Plus de vingt-deux mille personnes y sont déjà... Le lien est en bio.")
beat(t, s, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Pétrole : ce que l'OPEP+ ne dit pas", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c.jpg"], "subs": 22760,
       "subs_at_word": w(t, "personnes"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "29 novembre 2026", "brand": "Invest Family Fr", "hook_type": "breaking", "hook_formula": "coupable inattendu",
        "cta_angle": "Pendant que les gros titres parlent de guerre, le vrai mouvement se jouait ailleurs", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "voice_id": "voice_ed52485f-b64d-4dc4-8080-0847ae629dad", "model": "elevenlabs-v3", "speed": 1.08, "stability": 0.5},
        "sources": ["https://urgent.news/2026/11/29/opec-agrees-in-principle-to-keep-oil-quotas-unchanged-in-q1-2027",
                    "https://www.brecorder.com/news/40451105/opec-set-to-keep-oil-production-targets-steady",
                    "https://political.org/2026/11/29/opec-set-to-hold-oil-output-targets-steady-into-early-2027-as-iran-war-and-capacity-disputes-persist/",
                    "https://discoveryalert.com/news/opec-plus-production-targets-capacity-dispute-november-2026",
                    "https://rallies.ai/news/opec-set-to-keep-oil-output-unchanged-as-iran-war-capacity-rifts-persist-5dd1caba71e96aae"],
        "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats", sum(len(b["say"].split()) for b in B), "mots")
