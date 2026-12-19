import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep121_dette_ecole'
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
def clip(n): return {"clip": f"b{n}.mp4", "ss": SS.get(str(n), 1), "cx": CX.get(str(n), 0.5), "inset": 0}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(f"{n}b"), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
SEL = "Selectra · 14 déc. 2026"; UP = "Upside · 17 déc. 2026"; LF = "Légifiscal · 18 déc. 2026"
OF = "Ouest-France · 18 déc. 2026"; RB = "Reuters via Boursorama · 18 déc. 18h24"; AP = "Acteurs publics · 21 sept. 2026"

t = cur()
beat(two("0", "chèque"),
 [{"type": "date", "text": "SAMEDI 19 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 1},
  {"type": "news", "at_word": 0, "left": "BUDGET 2027", "right": "14 DÉC. 2026", "tag": "DETTE PUBLIQUE",
   "headline": "La dette de l'État coûterait plus que l'école",
   "highlight": "plus que l'école", "sub": "charge de la dette 2027 vs enseignement scolaire · " + SEL}])
t = cur()
beat(two("1", "commence"),
 [{"type": "news", "at_word": 0, "left": "ASSEMBLÉE NATIONALE", "right": "18 DÉC. 2026", "tag": "BUDGET 2027",
   "headline": "Les budgets de l'État et de la Sécu 2027 définitivement adoptés",
   "highlight": "définitivement adoptés", "sub": "après le rejet des dernières motions de censure · " + OF + " · " + LF}])
t = cur()
beat(scr("2"),
 [{"type": "screen_duo",
   "a": {"kicker": "VOIX POUR LA CENSURE", "value_to": 149, "decimals": 0, "suffix": "", "color": "red", "desc": "motion socialiste · 18 déc."},
   "b_at_word": w(t, "288"),
   "b": {"kicker": "MAJORITÉ NÉCESSAIRE", "value_to": 288, "decimals": 0, "suffix": "", "color": "gold", "desc": "14 motions rejetées depuis le 11 déc. · " + LF}}])
t = cur()
beat(clip("3"),
 [{"type": "bigtitle", "lines": ["UN CHIFFRE", "DONNE LE VERTIGE"], "at_word": w(t, "chiffre")}])
t = cur()
beat(scr("4"),
 [{"type": "screen_counter", "kicker": "INTÉRÊTS DE LA DETTE · 2027", "value_from": 0, "value_to": 91.2, "decimals": 1,
   "suffix": " Md€", "color": "red", "pill": "TOUTES ADMINISTRATIONS", "desc": "65,7 Md€ en 2025 · 79,2 Md€ en 2026 · " + UP + " · " + SEL}])
t = cur()
beat(scr("5"),
 [{"type": "screen_duo",
   "a": {"kicker": "DETTE DE L'ÉTAT · 2026", "value_to": 61.6, "decimals": 1, "suffix": " Md€", "color": "gold", "desc": "estimation révisée"},
   "b_at_word": w(t, "10"),
   "b": {"kicker": "2027", "value_to": 71.9, "decimals": 1, "suffix": " Md€", "color": "red", "desc": "+10,3 Md€ en un an · " + SEL}}])
t = cur()
beat(clip("6"),
 [{"type": "bigtitle", "lines": ["COMMENT EN EST-ON", "ARRIVÉ LÀ ?"], "at_word": 1}])
t = cur()
beat(clip("7"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(scr("8"),
 [{"type": "screen_counter", "kicker": "DETTE PUBLIQUE · EN % DU PIB", "value_from": 0, "value_to": 121.7, "decimals": 1,
   "suffix": " %", "color": "red", "pill": "PRÉVISION 2027", "desc": "119,3 % prévu en 2026 · 3 814 Md€ · " + UP + " · " + AP}])
t = cur()
beat(scr("9"),
 [{"type": "screen_duo",
   "a": {"kicker": "FRANCE · TAUX À 10 ANS", "value_to": 4.52, "decimals": 2, "suffix": " %", "color": "red", "desc": "OAT · clôture du 18 déc."},
   "b_at_word": w(t, "Allemagne"),
   "b": {"kicker": "ALLEMAGNE · TAUX À 10 ANS", "value_to": 3.17, "decimals": 2, "suffix": " %", "color": "gold", "desc": "Bund · " + RB}}])
t = cur()
beat(two("10", "armée"),
 [{"type": "ticket", "at_word": 0, "title": "BUDGET 2027", "subtitle": "En milliards d'euros", "rows": [["Charge de la dette (État)", "71,9"], ["Enseignement scolaire", "65,5"], ["Défense", "63,4"]], "total": ["Dette − école", "+6,4 Md€"]},
  {"type": "source", "text": "projet de loi de finances 2027 · " + SEL}])
t = cur()
beat(scr("11"),
 [{"type": "screen_counter", "kicker": "SUR 1 000 € D'IMPÔT SUR LE REVENU", "value_from": 0, "value_to": 701, "decimals": 0,
   "suffix": " €", "color": "red", "pill": "POUR LES INTÉRÊTS DE LA DETTE", "desc": "639 € pour l'école · 619 € pour la défense · " + SEL}])
t = cur()
beat(clip("12"),
 [{"type": "news", "at_word": 0, "left": "SÉNAT", "right": "PLF 2027", "tag": "HYPOTHÈSE DE TAUX",
   "headline": "Taux à 10 ans de 4,3 % fin 2027 : une hypothèse jugée optimiste",
   "highlight": "jugée optimiste", "sub": "l'État empruntait déjà vers 5 % en novembre · " + SEL}])
t = cur()
beat(scr("13"),
 [{"type": "screen_duo",
   "a": {"kicker": "DÉFICIT 2027 · BDF", "value_to": 5.4, "decimals": 1, "suffix": " %", "color": "red", "desc": "en % du PIB"},
   "b_at_word": w(t, "objectif"),
   "b": {"kicker": "OBJECTIF DU GOUVERNEMENT", "value_to": 5.0, "decimals": 1, "suffix": " %", "color": "gold", "desc": OF + " · " + UP}}])
t = cur()
beat(scr("14"),
 [{"type": "screen_counter", "kicker": "INTÉRÊTS DE LA DETTE · 2030", "value_from": 91, "value_to": 125.8, "decimals": 0,
   "suffix": " Md€", "color": "red", "pill": "TRAJECTOIRE PRÉVUE", "desc": "125,8 Md€ prévus en 2030 · 91,2 Md€ en 2027 · " + UP}])
t = cur()
beat(clip("15"),
 [{"type": "bigtitle", "lines": ["LES SAGES TRANCHENT", "AVANT LE 31 DÉC."], "at_word": w(t, "Conseil")},
  {"type": "source", "text": "saisi par le Premier ministre · publication au JO avant le 31 déc. · " + LF}])
t = cur()
beat(two("16", "toi"),
 [{"type": "bigtitle", "lines": ["QUI PAIERA ?", "TOI… OU TES ENFANTS ?"], "at_word": 1}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Budget 2027 : ce que la dette va te coûter, décortiqué",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "19 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "headline", "hook_formula": "coupable inattendu",
 "cta_angle": "Si tu veux comprendre avant les autres au lieu de subir",
 "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": [
  "https://www.legifiscal.fr/actualites-fiscales/4798-budget-2027-definitivement-adopte-dernieres-motions-rejetees-calendrier-complet-plf.html",
  "https://www.ouest-france.fr/economie/budget-collectivites-etat/les-ultimes-motions-de-censures-contre-le-gouvernement-rejetees-a-lassemblee-le-budget-2027-est-desormais-definitivement-adopte-ddebbe10-fb00-11f1-a606-fb5dc38b9a4b",
  "https://selectra.info/finance/actualites/marche/impot-revenu-interets-dette-part-1000-euros",
  "https://www.upside24.com/articles/budget-2027-lecornu-resiste-censures-charge-dette",
  "https://acteurspublics.fr/articles/la-charge-de-la-dette-devrait-selever-a-91-milliards-deuros-en-2027-loin-devant-les-traditionnels-postes-de-depenses-de-letat/",
  "https://www.boursorama.com/bourse/actualites/l-europe-finit-en-hausse-assimilant-les-dernieres-donnees-de-l-annee-2017ad77bf86bd84c0b0a78fe7b3dc6f"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec_full.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats ok")
