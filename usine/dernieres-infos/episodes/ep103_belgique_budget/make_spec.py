import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep103_belgique_budget'
D = f'/home/claude/kit/episodes/{EP}'
exec(open(f'{D}/beats_text.py').read())
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json')) if os.path.exists(f'{D}/cx.json') else {}
SS = json.load(open(f'{D}/ss.json')) if os.path.exists(f'{D}/ss.json') else {}
def clip(n, ss=None, cx=None):
    return {"clip": f"b{n}.mp4", "ss": SS.get(n, 1) if ss is None else ss, "cx": CX.get(n, 0.5) if cx is None else cx}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
i = iter(T)
def beat(bg, overlays, **kw):
    text, say = next(i)
    b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b); return text

RTR = "Reuters (Boursorama) · 12 déc. 2026"
AFP = "AFP (La Libre, Boursorama) · 12 déc. 2026"
E1 = "Europe 1 / AFP · 12 déc. 2026"
SR = "Sud Radio · 12 déc. 2026"
PS = "Public Sénat · 10 déc. 2026"
UP = "Upside · 5 déc. 2026"

t = T[0][0]
beat({"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "milliards"))]},
     [{"type": "date", "text": "DIMANCHE 13 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 1},
      {"type": "news", "at_word": 0, "left": "BRUXELLES", "right": "12 DÉC. 2026", "tag": "BUDGET",
       "headline": "Chute du gouvernement belge, faute d'accord sur le budget",
       "highlight": "Chute du gouvernement", "sub": f"{AFP} · {RTR}"}])
t = T[1][0]
beat({"shots": [clip("1"), dict(clip("1b"), at_word=w(t, "pire"))]},
     [{"type": "bigtitle", "lines": ["PAS EN FRANCE.", "EN BELGIQUE."], "at_word": 0}])
t = T[2][0]
beat({"shots": [clip("2"), dict(clip("6b"), at_word=w(t, "partis"))]},
     [{"type": "bigtitle", "lines": ["5 PARTIS,", "ZÉRO ACCORD"], "at_word": w(t, "partis")},
      {"type": "source", "text": f"Démission acceptée par le roi · {AFP}"}])
t = T[3][0]
beat(scr("3"),
     [{"type": "screen_duo", "a": {"kicker": "EFFORTS RÉCLAMÉS D'ICI 2029", "value_to": 10, "decimals": 0, "prefix": "", "suffix": " Md€", "color": "gold", "desc": "par Bart De Wever"},
       "b_at_word": w(t, "déficit"), "b": {"kicker": "DÉFICIT BELGE", "value_to": 5, "decimals": 0, "prefix": "+ de ", "suffix": " %", "color": "red", "desc": f"du PIB · {AFP}"}}])
t = T[4][0]
beat(scr("4"),
     [{"type": "screen_counter", "kicker": "TAUX BELGE À 10 ANS", "value_from": 3.5, "value_to": 4.0, "decimals": 2, "prefix": "", "suffix": " %", "color": "red",
       "pill": "EN SIX MOIS", "desc": f"≈ 3,5 % il y a six mois · {RTR}"}])
t = T[5][0]
beat(scr("5"),
     [{"type": "screen_duo", "a": {"kicker": "TAUX À 10 ANS · FRANCE", "value_to": 4.42, "decimals": 2, "prefix": "", "suffix": " %", "color": "red", "desc": "Belgique : 4,00 %"},
       "b_at_word": w(t, "Allemagne"), "b": {"kicker": "TAUX À 10 ANS · ALLEMAGNE", "value_to": 3.11, "decimals": 2, "prefix": "", "suffix": " %", "color": "gold", "desc": f"vendredi 11 déc. · {RTR}"}}])
t = T[6][0]
beat(clip("7"), [{"type": "bigtitle", "lines": ["LA FRANCE,", "LA PROCHAINE ?"], "at_word": 1}])
t = T[7][0]
beat(clip("8"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = T[8][0]
beat({"shots": [clip("9"), dict(clip("10b"), at_word=w(t, "budget"))]},
     [{"type": "bigtitle", "lines": ["BUDGET 2027", "TOUJOURS PAS VOTÉ"], "at_word": w(t, "budget")}])
t = T[9][0]
beat({"shots": [clip("10"), dict(clip("10b"), at_word=w(t, "déficit"), ss=6)]},
     [{"type": "news", "at_word": 0, "left": "ROLAND LESCURE", "right": "12 DÉC. 2026", "tag": "BUDGET 2027",
       "headline": "4 milliards d'euros d'efforts en plus pour tenir 5 % de déficit en 2027",
       "highlight": "4 milliards d'euros", "sub": f"Le Parisien via {E1} · {SR}"}])
t = T[10][0]
beat(scr("11"),
     [{"type": "screen_duo", "a": {"kicker": "POSTES SUPPRIMÉS", "value_to": 4800, "decimals": 0, "prefix": "", "suffix": "", "color": "red", "desc": "1 800 en administration centrale + 3 000 chez les opérateurs"},
       "b_at_word": w(t, "700"), "b": {"kicker": "TAXE GRANDES ENTREPRISES", "value_to": 700, "decimals": 0, "prefix": "+", "suffix": " M€", "color": "gold", "desc": f"{E1} · {SR}"}}])
t = T[11][0]
beat({"shots": [clip("16"), dict(clip("12b"), at_word=w(t, "budget"))]},
     [{"type": "bigtitle", "lines": ["LUNDI : CENSURE", "PUIS 2 × 49.3 ?"], "at_word": 0},
      {"type": "source", "text": f"Adoption visée le 18 décembre · {E1} · {SR}"}])
t = T[12][0]
beat({"shots": [clip("14"), dict(clip("14b"), at_word=w(t, "barème"))]},
     [{"type": "bigtitle", "lines": ["TON IMPÔT :", "BARÈME FIGÉ ?"], "at_word": w(t, "barème")},
      {"type": "source", "text": f"Loi spéciale = pas d'indexation du barème · {PS} · {UP}"}])
t = T[13][0]
beat(scr("15"),
     [{"type": "screen_counter", "kicker": "DETTE BELGE PRÉVUE EN 2027", "value_from": 100, "value_to": 113.4, "decimals": 1, "prefix": "", "suffix": " %", "color": "red",
       "pill": "LA FRANCE FAIT PIRE", "desc": f"du PIB · Commission européenne via {RTR}"}])
t = T[14][0]
beat(clip("6"), [{"type": "bigtitle", "lines": ["BUDGET VOTÉ,", "OU EFFET BELGE ?"], "at_word": 1}])
t = T[15][0]
beat({"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Belgique sans gouvernement : la France est-elle la prochaine ?", "imgs": ["tg_4b2fa9a8.jpg", "tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
     cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "13 décembre 2026", "brand": "Invest Family Fr", "hook_type": "headline", "hook_formula": "personne n'en parle",
        "cta_angle": "Chaque soir je trie le bruit politique pour garder ce qui touche ton argent", "cta_type": "notif_scroll",
        "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
        "sources": ["https://www.boursorama.com/actualite-economique/actualites/belgique-chute-du-gouvernement-et-demission-de-wever-pour-cause-d-impasse-budgetaire-a6513dedbe3fa486387adfd2218a1942",
                    "https://www.lalibre.be/dernieres-depeches/2026/12/12/chute-du-gouvernement-belge-faute-daccord-sur-le-budget-AJYN36WY4ZA5NL7T46POKBLGT4/",
                    "https://www.boursorama.com/actualite-economique/actualites/chute-du-gouvernement-belge-faute-d-accord-sur-le-budget-28d59840b3ce1446e54420ee064412e0",
                    "https://www.europe1.fr/politique/budget-2027-letat-et-ses-operateurs-fourniront-plus-de-la-moitie-de-leffort-supplementaire-de-4-milliards-deuros-annonce-1256882",
                    "https://www.sudradio.fr/societe/budget-letat-et-ses-operateurs-a-nouveau-a-contribution-detaille-lescure",
                    "https://www.publicsenat.fr/actualites/politique/budget-2027-49-3-ordonnances-loi-speciale-quelle-serait-loption-preferable-pour-sebastien-lecornu",
                    "https://www.upside24.com/articles/budget-2027-loi-speciale-gelerait-bareme-impot"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
