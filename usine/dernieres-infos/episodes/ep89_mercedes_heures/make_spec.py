import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep89_mercedes_heures'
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

AI = "Auto Infos · 7 déc. 2026"
PM = "Politique Matin · 7 déc. 2026"
UP = "Upside24 · 6 déc. 2026"
SC = "SpazioCrypto · 6 déc. 2026"
BO = "Boursorama (Reuters) · 7 déc. 2026"

t = "2 h 30 de travail en plus chaque semaine. Sans un euro de plus."
beat(t, "Deux heures trente de travail en plus, chaque semaine... Sans un euro de plus.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "Sans"))]},
     [{"type": "hook_bignum", "value_to": 2, "prefix": "+", "suffix": " H 30", "unit": "DE TRAVAIL PAR SEMAINE · SANS HAUSSE DE SALAIRE",
       "label": "Accord Mercedes-Benz · samedi 5 décembre 2026", "logos": ["MBG"], "reveal_at_word": w(t, "Sans"), "count_dur": 0.7}])

t = "Et ce n'est pas une start-up. C'est Mercedes, en Allemagne."
beat(t, "Et ce n'est pas une start-up... C'est Mercedes, en Allemagne.",
     clip("1"),
     [{"type": "stock", "key": "MBG", "name": "Mercedes-Benz", "sub": "Accord avec le syndicat IG Metall", "size": "big", "y": 1480, "at_word": w(t, "Mercedes")},
      {"type": "source", "text": f"{AI} · {PM}"}])

t = "Samedi, ses salariés ont accepté de passer de 35 à 37,5 heures par semaine."
beat(t, "Samedi, ses salariés ont accepté de passer de trente-cinq à trente-sept heures et demie par semaine.",
     scr("2"),
     [{"type": "screen_duo",
       "a": {"kicker": "AVANT · HEURES / SEMAINE", "value_to": 35, "decimals": 0, "prefix": "", "suffix": " h", "color": "gold", "desc": "Usines Mercedes en Allemagne"},
       "b_at_word": w(t, "37"),
       "b": {"kicker": "APRÈS · MÊME SALAIRE", "value_to": 37.5, "decimals": 1, "prefix": "", "suffix": " h", "color": "red", "desc": f"{AI} · {UP}"}}])

t = "Résultat : chaque heure travaillée est payée environ 6,7 % de moins."
beat(t, "Résultat... chaque heure travaillée est payée environ sept pour cent de moins.",
     scr("3"),
     [{"type": "screen_counter", "kicker": "SALAIRE PAR HEURE TRAVAILLÉE", "value_from": 0, "value_to": 6.7, "decimals": 1,
       "prefix": "−", "suffix": " %", "color": "red", "pill": "2,5 H DE PLUS · 0 € DE PLUS", "desc": f"{AI} · {UP} · {SC}", "logo": "MBG"}])

t = "Pire encore : une prime saute dès le 1er janvier, une autre baisse en 2027."
beat(t, "Pire encore... une prime saute dès le premier janvier, une autre baisse en deux mille vingt-sept.",
     clip("4"),
     [{"type": "news", "at_word": w(t, "prime"), "left": "ACCORD DU 5 DÉC.", "right": "PRIMES", "tag": "MERCEDES",
       "headline": "Prime T-ZUG B supprimée au 1er janvier, prime T-ZUG A réduite à partir de 2027",
       "highlight": "supprimée", "sub": f"{AI} · {SC}"}])

t = "Alors, pourquoi des milliers de salariés disent-ils oui ?"
beat(t, "Alors... pourquoi des milliers de salariés disent-ils oui ?",
     clip("5"),
     [{"type": "bigtitle", "lines": ["POURQUOI", "ILS DISENT OUI ?"], "at_word": w(t, "pourquoi")}])

t = "Ce genre de dossier, je le décrypte en direct sur mon Telegram. Lien en bio."
beat(t, "Ce genre de dossier, je le décrypte en direct sur mon Telegram. Lien en bio.",
     clip("6"),
     [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "Parce qu'en novembre, Mercedes avait gelé ses investissements et évoqué la fermeture de deux usines."
beat(t, "Parce qu'en novembre, Mercedes avait gelé ses investissements... et évoqué la fermeture de deux usines.",
     {"shots": [clip("7"), dict(clip("7b"), at_word=w(t, "fermeture"))]},
     [{"type": "news", "at_word": w(t, "gelé"), "left": "MI-NOVEMBRE", "right": "ALLEMAGNE", "tag": "MERCEDES",
       "headline": "Mercedes gèle ses investissements en Allemagne et évoque la fermeture possible de deux usines",
       "highlight": "deux usines", "sub": f"{AI} · {UP} (ZDF) · {PM}"}])

t = "En échange, Mercedes promet plus de 7 milliards d'euros d'investissements, et garde toutes ses usines jusqu'à fin 2031."
beat(t, "En échange, Mercedes promet plus de sept milliards d'euros d'investissements... et garde toutes ses usines jusqu'à fin deux mille trente et un.",
     scr("8"),
     [{"type": "screen_counter", "kicker": "INVESTISSEMENTS PROMIS", "value_from": 0, "value_to": 7, "decimals": 0,
       "prefix": "+", "suffix": " Md€", "color": "gold", "pill": "TOUS LES SITES GARDÉS JUSQU'À FIN 2031", "desc": f"{AI} · {UP} · {SC}", "logo": "MBG"}])

t = "Le vrai coupable, c'est la Chine : les ventes de Mercedes y ont chuté de 31 % au troisième trimestre."
beat(t, "Le vrai coupable, c'est la Chine... les ventes de Mercedes y ont chuté de trente et un pour cent au troisième trimestre.",
     {"shots": [clip("10"), dict(scr("11"), at_word=w(t, "ventes"))]},
     [{"type": "tickers", "title": "MERCEDES · VENTES AU 3e TRIMESTRE 2026", "rows": [
         {"name": "Ventes en Chine", "pct": "−31 %", "at_word": w(t, "31"), "key": "MBG", "up": False}]},
      {"type": "source", "text": f"{AI} · {PM}"}])

t = "Et en Allemagne, une heure d'usine peut coûter jusqu'à 5 fois plus qu'en Europe de l'Est."
beat(t, "Et en Allemagne, une heure d'usine peut coûter jusqu'à cinq fois plus qu'en Europe de l'Est.",
     scr("12"),
     [{"type": "screen_counter", "kicker": "COÛT D'UNE HEURE D'USINE", "value_from": 1, "value_to": 5, "decimals": 0,
       "prefix": "x", "suffix": "", "color": "red", "pill": "JUSQU'À 5 FOIS · SELON LA DIRECTION", "desc": f"{AI} · {PM}", "logo": "MBG"}])

t = "En Bourse, Mercedes remonte d'environ 1 % ce lundi, vers 37,90 euros."
beat(t, "En Bourse, Mercedes remonte d'environ un pour cent ce lundi... vers trente-huit euros.",
     scr("13"),
     [{"type": "tickers", "title": "FRANCFORT · LUNDI 7 DÉC. MATIN", "rows": [
         {"name": "Mercedes-Benz", "pct": "+1,1 %", "at_word": w(t, "1"), "key": "MBG", "up": True},
         {"name": "Action Mercedes", "pct": "37,90 €", "at_word": w(t, "37"), "key": "MBG", "up": True}]},
      {"type": "source", "text": f"{BO} · clôture ven. 37,48 € ({UP})"}])

t = "Et chez nous ? En France, la durée légale reste de 35 heures."
beat(t, "Et chez nous ? En France, la durée légale reste de trente-cinq heures.",
     {"shots": [clip("14"), dict(clip("14b"), at_word=w(t, "durée"))]},
     [{"type": "bigtitle", "lines": ["EN FRANCE", "TOUJOURS 35 H"], "at_word": w(t, "France")}])

t = "Prochaine étape : l'accord doit encore être validé."
beat(t, "Prochaine étape... l'accord doit encore être validé.",
     clip("15"),
     [{"type": "stock", "key": "MBG", "name": "Mercedes-Benz", "sub": "Accord à valider", "y": 1500, "at_word": w(t, "accord")},
      {"type": "source", "text": f"{AI} · Newsquawk · 7 déc. 2026"}])

t = "Alors, sacrifice qui sauve les usines, ou début de la fin des 35 heures en Europe ?"
beat(t, "Alors... sacrifice qui sauve les usines, ou début de la fin des trente-cinq heures en Europe ?",
     clip("16"),
     [{"type": "bigtitle", "lines": ["SACRIFICE UTILE", "OU FIN DES 35 H ?"], "at_word": w(t, "sacrifice")}])

t = ("Si tu veux comprendre avant les autres au lieu de subir, rejoins mon Telegram : l'actu géopolitique et financière décortiquée, "
     "mes analyses d'actions détaillées et mes opportunités en temps réel, gratuitement. Plus de 22 000 personnes. Accès gratuit, lien en bio.")
say = ("Si tu veux comprendre avant les autres au lieu de subir, rejoins mon Telegram... l'actu géopolitique et financière décortiquée, "
       "mes analyses d'actions détaillées et mes opportunités en temps réel, gratuitement. Plus de vingt-deux mille personnes. Accès gratuit, lien en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Mercedes, 37,5 h : ce que ça annonce pour l'Europe", "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "7 décembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum",
        "hook_formula": "chiffre choc", "cta_angle": "Si tu veux comprendre avant les autres au lieu de subir",
        "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.auto-infos.fr/article/mercedes-benz-les-salaries-acceptent-de-travailler-davantage-pour-preserver-leurs-usines.294710",
                    "https://www.politiquematin.fr/mercedes-benz-semaine-35-heures-allemagne-derogation-2026",
                    "https://www.upside24.com/articles/mercedes-benz-passe-a-37-5-heures-payees-35",
                    "https://en.spaziocrypto.com/macroeconomics/mercedes-7-billion-germany-plants-deal-extra-hours/",
                    "https://particle.news/story/mercedesbenz-keeps-all-german-plants-in-deal-that-extends-workweek",
                    "https://www.boursorama.com/bourse/actualites/les-valeurs-a-suivre-a-paris-et-en-europe-actualise-267028a89849abaeda4f14ff8c29ce1b",
                    "https://stocknow.ai/en/breaking-news/f3q3hooqc39p7ry77n6b3itr/newsquawk-daily-european-equity-opening-news-7th-december-2026"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/voice_text.txt', 'w').write("\n".join(b["say"] for b in B))
print(len(B), "beats,", sum(len(b["say"]) for b in B), "car.")
