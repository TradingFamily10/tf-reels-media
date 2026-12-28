import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = os.path.dirname(os.path.abspath(__file__))
exec(open(f'{D}/beats_text.py').read())
def w(text, word, n=0):
    t = tokens(text); k = 0
    for i, x in enumerate(t):
        if word.lower() in x.lower():
            if k == n: return i
            k += 1
    raise SystemExit(f"mot introuvable: {word} dans {text}")
CX = json.load(open(f'{D}/cx.json')) if os.path.exists(f'{D}/cx.json') else {}
def clip(n): return {"clip": f"b{n}.mp4", "ss": CX.get(str(n)+"_ss", 1), "cx": CX.get(str(n), 0.5), "inset": 0}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
EN = "Entrevue · 24 déc. 2026"
SP = "Sortiraparis · 24 déc. 2026"
JE = "Le Journal des Entreprises · 9 déc. 2026"
# 0 hook breaking
t = cur()
beat(two("0", "0b", "BHV"),
 [{"type": "date", "text": "VENDREDI 25 DÉCEMBRE 2026 · DERNIÈRES INFOS", "until_beat": 0},
  {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["DIMANCHE, 19 H…", "170 ANS D'HISTOIRE", "S'ÉTEIGNENT"]},
  {"type": "stock", "key": "BHV", "name": "BHV Marais", "sub": "fondé en 1856 · Paris", "pct": "FERMETURE", "up": False, "size": "big", "y": 1540, "at_word": w(t, "BHV")}])
# 1
t = cur()
beat(clip(1), [{"type": "bigtitle", "lines": ["PARLY 2 AUSSI", "LE MÊME SOIR"], "at_word": w(t, "Parly")},
  {"type": "source", "text": f"{EN} · {SP}"}])
# 2
beat(scr(2), [{"type": "screen_counter", "logo": "BHV", "kicker": "SALARIÉS CONCERNÉS", "value_from": 0, "value_to": 660, "decimals": 0,
   "suffix": "", "color": "red", "pill": "MARAIS + PARLY 2", "desc": f"« près de 660 » · {EN} · {SP}"}])
# 3
beat(clip(3), [{"type": "ticket", "at_word": 0, "title": "FERMETURE AVANCÉE", "subtitle": "BHV Marais et BHV Parly 2",
   "rows": [["Prévu", "lun. 11 janv. 2027", "BHV"], ["Finalement", "dim. 27 déc. · 19 h", "BHV"]], "total": ["Avance", "2 semaines"]},
  {"type": "source", "text": f"{EN} · {SP}"}])
# 4
beat(clip(4), [{"type": "news", "at_word": 0, "left": "TRIBUNAL DE PARIS", "right": "18 DÉC. 2026", "tag": "AUDIENCE",
   "headline": "Mandataires et procureur pour la liquidation, faute de trésorerie au-delà du 31 décembre",
   "highlight": "faute de trésorerie", "sub": f"tribunal des activités économiques de Paris · {SP}"}])
# 5
t = cur()
beat(scr(5), [{"type": "screen_duo", "a": {"kicker": "CHIFFRE D'AFFAIRES 2024", "logo": "BHV", "value_to": 242.7, "decimals": 1, "suffix": " M€", "color": "gold",
   "desc": f"SEGM BHV · {EN}"}, "b_at_word": w(t, "fondu"),
   "b": {"kicker": "CHIFFRE D'AFFAIRES 2025", "logo": "BHV", "value_to": 170.3, "decimals": 1, "suffix": " M€", "color": "red", "desc": f"près de −30 % · {EN}"}}])
# 6
t = cur()
beat(scr(6), [{"type": "screen_duo", "a": {"kicker": "PASSIF DÉCLARÉ", "logo": "BHV", "value_to": 161.5, "decimals": 1, "suffix": " M€", "color": "red",
   "desc": f"jugement du 2 nov. 2026 · {EN}"}, "b_at_word": w(t, "caisse"),
   "b": {"kicker": "DISPONIBLE EN CAISSE", "logo": "BHV", "value_to": 0.41, "decimals": 2, "suffix": " M€", "color": "gold", "desc": f"≈ 410 000 € · {EN}"}}])
# 7
t = cur()
beat(clip(7), [{"type": "bigtitle", "lines": ["COMMENT EN", "ARRIVER LÀ ?"], "at_word": w(t, "comment")}])
# 8 CTA court
t = cur()
beat(clip(8), [{"type": "phone", "mode": "mini", "img": "tg_3435c02c_top.jpg", "bio_at_word": w(t, "bio")}], cta="short")
# 9
beat(clip(9), [{"type": "ticket", "at_word": 0, "title": "LA CHUTE EN 4 DATES", "subtitle": "BHV Marais",
   "rows": [["Nov. 2023", "Vendu à la SGM", "BHV"], ["Nov. 2025", "Arrivée de Shein", "BHV"], ["Juin 2026", "Nouvelle direction", "BHV"], ["2 nov. 2026", "Redressement judiciaire", "BHV"]],
   "total": ["Fin", "27 déc. 2026"]},
  {"type": "source", "text": f"{EN}"}])
# 10
beat(clip(10), [{"type": "news", "at_word": 0, "left": "BHV MARAIS", "right": "NOV. 2025", "tag": "LA POLÉMIQUE",
   "headline": "Shein s'installe au BHV : polémique, manifestations et départs de marques",
   "highlight": "Shein", "sub": f"dont la créatrice Agnès b. · {EN}"}])
# 11
t = cur()
beat(clip(11), [{"type": "bigtitle", "lines": ["7 MOIS PLUS TARD…", "TROP TARD"], "at_word": w(t, "Sept")}])
# 12
beat(scr(12), [{"type": "screen_counter", "logo": "BAM", "kicker": "REPRISE AVORTÉE", "value_from": 0, "value_to": 106, "decimals": 0,
   "suffix": "", "color": "gold", "pill": "EMPLOIS GARDÉS · LOYER REFUSÉ", "desc": f"projet de Cédric Meston · propriétaire des murs : Brookfield · {SP} · {EN}"}])
# 13
beat(scr(13), [{"type": "screen_counter", "logo": "EUR", "kicker": "DÉFAILLANCES · 12 MOIS", "value_from": 60000, "value_to": 71153, "decimals": 0,
   "suffix": "", "color": "red", "pill": "+4,5 % SUR UN AN", "desc": f"cumul à fin octobre 2026 · Banque de France · {JE}"}])
# 15
beat(clip(15), [{"type": "ticket", "at_word": 0, "title": "À SURVEILLER", "subtitle": "la fin du BHV Marais",
   "rows": [["Dim. 27 déc.", "Fermeture à 19 h", "BHV"], ["Lun. 11 janv.", "Décision du tribunal", "BHV"], ["Lun. 18 janv.", "Cartes cadeaux à déclarer", "BHV"]],
   "total": ["Auprès de", "mandataires"]},
  {"type": "source", "text": f"{SP} · {EN}"}])
# 16
t = cur()
beat(clip(16), [{"type": "bigtitle", "lines": ["LE GRAND MAGASIN…", "PEUT-IL SURVIVRE ?"], "at_word": w(t, "grand")}])
# 17 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "BHV : ce que sa chute dit du commerce français",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
   cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})
spec = {"id": "ep138_bhv_fermeture", "date_label": "25 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "breaking", "hook_formula": "compte à rebours",
 "cta_angle": "Les faillites ne préviennent jamais, les signaux sont toujours là",
 "cta_type": "notif_scroll", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": ["https://entrevue.fr/economie/apres-170-ans-dhistoire-le-bhv-marais-et-parly-2-ferme-definitivement/",
  "https://www.sortiraparis.com/actualites/a-paris/articles/361936-bhv-marais-a-paris-vers-une-fermeture-definitive-en-janvier-2027-apres-170-ans-d-histoire",
  "https://www.boursorama.com/actualite-economique/",
  "https://www.lejournaldesentreprises.com/article/la-banque-de-france-recense-71153-defaillances-dentreprises-sur-douze-mois-2148959"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
