import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = '/home/claude/kit/episodes/ep135_dior_arnault'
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
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
BO = "Boursorama · 24 déc. 2026"
ABC = "ABC Bourse · 23 déc. 2026"
FE = "France Épargne · 23 déc. 2026"
ZB = "Zonebourse · 23 déc. 2026"
BR = "Reuters via Boursorama · 24 déc. 2026"
t = cur()
beat(two("0", "0b", "Arnault"),
 [{"type": "hook_bignum", "value_to": 426, "suffix": " €", "unit": "PAR ACTION CHRISTIAN DIOR", "label": "offre de la famille Arnault · 23 déc. 2026",
   "logos": ["CDI", "MC"], "reveal_at_word": w(t, "Arnault"), "count_dur": 1.0},
  {"type": "source", "text": BO + " · " + ABC}])
t = cur()
beat(clip("1"), [{"type": "bigtitle", "lines": ["PAS VRAIMENT", "UN CADEAU"], "at_word": w(t, "pas")}])
t = cur()
beat(clip("2"),
 [{"type": "news", "at_word": 0, "left": "CHRISTIAN DIOR", "right": "23 DÉC. 2026", "tag": "OFFRE PUBLIQUE DE RETRAIT",
   "headline": "La famille Arnault proposera 426 € par action Christian Dior, payés en numéraire", "highlight": "426 €",
   "sub": "Offre sur les actions qu'elle ne détient pas encore · " + ABC}])
t = cur()
beat(scr("3"),
 [{"type": "screen_duo",
   "a": {"kicker": "CLÔTURE · 23 DÉC.", "logo": "CDI", "value_to": 422.6, "decimals": 2, "suffix": " €", "color": "gold", "desc": ZB},
   "b_at_word": w(t, "prime"),
   "b": {"kicker": "PRIX DE L'OFFRE", "logo": "CDI", "value_to": 426, "decimals": 0, "suffix": " €", "color": "green", "desc": "prime ≈ 0,8 % · " + FE}}])
t = cur()
beat(scr("4"),
 [{"type": "screen_duo",
   "a": {"kicker": "PRIX DE SEPTEMBRE", "logo": "CDI", "value_to": 469.05, "decimals": 2, "suffix": " €", "color": "gold", "desc": "annonce du 23 sept. · " + FE},
   "b_at_word": w(t, "nouveau"),
   "b": {"kicker": "PRIX DE DÉCEMBRE", "logo": "CDI", "value_to": 426, "decimals": 0, "suffix": " €", "color": "red", "desc": "≈ −9 % · " + FE}}])
t = cur()
beat(clip("5"), [{"type": "bigtitle", "lines": ["POURQUOI", "UN TEL RABAIS ?"], "at_word": w(t, "pourquoi")}])
t = cur()
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(clip("7"),
 [{"type": "stock", "key": "MC", "name": "LVMH", "sub": "Euronext Paris · 23 déc. · 372,30 €", "pct": "+1,31 %", "up": True, "size": "big", "y": 1440, "at_word": w(t, "LVMH")},
  {"type": "source", "text": "Prix = 95 % de l'actif net réévalué au 31 août · " + ABC}])
t = cur()
beat(scr("8"),
 [{"type": "screen_duo",
   "a": {"kicker": "LVMH · SEPTEMBRE", "logo": "MC", "value_to": 423.18, "decimals": 2, "suffix": " €", "color": "gold", "desc": "cours moyen sur 1 mois · " + FE},
   "b_at_word": w(t, "384"),
   "b": {"kicker": "LVMH · DÉCEMBRE", "logo": "MC", "value_to": 383.51, "decimals": 2, "suffix": " €", "color": "red", "desc": ABC + " · " + FE}}])
t = cur()
beat(clip("9"),
 [{"type": "stock", "key": "CDI", "name": "Christian Dior", "sub": "depuis le 1er janvier · clôture 23 déc.", "pct": "−29,03 %", "up": False, "size": "big", "y": 1440, "at_word": w(t, "Dior")},
  {"type": "source", "text": ZB}])
t = cur()
beat(two("10", "10b", "rachat"),
 [{"type": "screen_counter", "logo": "CDI", "kicker": "FAMILLE ARNAULT", "value_from": 0, "value_to": 96, "decimals": 0, "suffix": " %",
   "color": "gold", "pill": "PART DE DIOR DÉJÀ CONTRÔLÉE", "desc": "≈ 4,4 millions d'actions restantes · " + ABC},
  {"type": "ticket", "at_word": w(t, "rachat"), "title": "LE RACHAT DU RESTE", "subtitle": "offre de retrait · numéraire",
   "rows": [["Titres visés", "≈ 4,4 millions", "CDI"], ["Prix", "426 € par action", "CDI"]],
   "total": ["Montant", "≈ 1,9 Md€"]},
  {"type": "source", "text": FE}])
t = cur()
beat(clip("11"),
 [{"type": "news", "at_word": w(t, "retrait"), "left": "CHRISTIAN DIOR", "right": "23 DÉC. 2026", "tag": "LE DÉTAIL",
   "headline": "L'offre ne sera pas suivie d'un retrait obligatoire", "highlight": "pas suivie d'un retrait obligatoire",
   "sub": "Personne n'est forcé d'apporter ses titres · " + ABC + " · " + BO}])
t = cur()
beat(scr("12"),
 [{"type": "screen_duo",
   "a": {"kicker": "DIOR · ÉCHANGES", "logo": "CDI", "value_to": 7880, "decimals": 0, "suffix": "", "color": "red", "desc": "mercredi 23 déc. · " + FE},
   "b_at_word": w(t, "contre"),
   "b": {"kicker": "LVMH · ÉCHANGES", "logo": "MC", "value_to": 394000, "decimals": 0, "prefix": "> ", "suffix": "", "color": "gold", "desc": FE}}])
t = cur()
beat(clip("13"),
 [{"type": "tickers", "title": "BILAN 2026 · AU 24 DÉC.", "rows": [
   {"name": "CAC 40", "pct": "+2,74 %", "at_word": w(t, "CAC")},
   {"name": "Stoxx 600", "pct": "+11,2 %", "at_word": w(t, "Stoxx")},
   {"name": "Christian Dior", "pct": "−29,03 %", "at_word": w(t, "11"), "key": "CDI"}]},
  {"type": "source", "text": BR + " · " + ZB}])
t = cur()
beat(clip("14"),
 [{"type": "ticket", "at_word": 0, "title": "À SURVEILLER", "subtitle": "calendrier de l'offre",
   "rows": [["30 déc.", "Vote des actionnaires (passage en SCA)", "CDI"], ["Janvier 2027", "Dépôt du projet d'offre à l'AMF", "CDI"], ["1er trim. 2027", "Ouverture de l'offre", "CDI"]],
   "total": ["Prix proposé", "426 €"]},
  {"type": "source", "text": BO + " · " + FE}])
t = cur()
beat(clip("15"), [{"type": "bigtitle", "lines": ["RACHAT ÉQUITABLE…", "OU SORTIE AU RABAIS ?"], "at_word": w(t, "ou")}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Dior : ce que l'offre Arnault change pour les petits porteurs", "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
   "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ENTRE DANS LE CANAL"}],
 cta="long", endcard={"duration": 1.8, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})
spec = {"id": "ep135_dior_arnault", "date_label": "24 décembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum", "hook_formula": "chiffre choc",
 "cta_angle": "Les grandes familles bougent leurs pions pendant les fêtes, quand tout le monde regarde ailleurs", "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://www.boursorama.com/bourse/actualites/le-prix-fixe-pour-l-opr-sur-les-actions-christian-dior-37344c08994b5b63be11d3e9744e7fae",
  "https://www.abcbourse.com/marches/newsContent/708102",
  "https://www.france-epargne.fr/news/christian-dior-la-famille-arnault-offre-426-euros-par-action-tout-pres-du-cours-de-bourse",
  "https://ch.zonebourse.com/actualite-bourse/christian-dior-le-groupe-familial-arnault-fixe-le-prix-de-son-offre-publique-da-achat-en-numerair-ce7959dade80fe20",
  "https://www.boursorama.com/bourse/actualites/l-embellie-se-poursuit-en-europe-avant-noel-70488ac6b317adf88d222d6b4138483b"],
 "broll_credits": "broll_credits.json", "beats": B}
assert len(B) == len(T)
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print("ok", len(B))
