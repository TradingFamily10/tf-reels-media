import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
D = '/home/claude/kit/episodes/ep119_stellantis_renault'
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
ORDER = [0, 1, 2, 3, 5, 6, 8, 7, 9, 10, 11, 12, 13, 15, 16, 17]
def two(n, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(f"{n}b"), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)
def cur(): return T[len(B)][0]
ZB = "Zonebourse · 18 déc. 2026 08h41"; OF = "Option Finance · 18 déc. 08h52"; BOU = "Reuters via Boursorama · 18 déc. 2026"
ABC = "ABC Bourse · 16 déc. 2026"; GF = "GuruFocus · 17 déc. 2026"; BFM = "BFM Bourse · 17 déc. 2026"; SI = "Stablecoin Insider · 15 déc. 2026"

t = cur()
beat(two("0", "Stellantis"),
 [{"type": "hook_bignum", "value_to": 72, "prefix": "−", "suffix": " %", "unit": "DEPUIS LE 1ER JANVIER 2026",
   "label": "Stellantis en Bourse", "logos": ["STLA", "RNO"], "reveal_at_word": w(t, "Renault"), "count_dur": 1.0},
  {"type": "source", "text": "−72 % · " + BFM + " · −73 % · " + ABC}])
t = cur()
beat(scr(1),
 [{"type": "screen_duo",
   "a": {"kicker": "ANCIEN OBJECTIF", "logo": "STLA", "value_to": 6, "decimals": 0, "suffix": " €", "color": "gold", "desc": "JP Morgan · recommandation « neutre »"},
   "b_at_word": w(t, "à"),
   "b": {"kicker": "NOUVEL OBJECTIF", "logo": "STLA", "value_to": 2, "decimals": 0, "suffix": " €", "color": "red", "desc": "« sous-pondérer » · " + ZB + " · " + OF}}])
t = cur()
beat(two("2", "autour"),
 [{"type": "stock", "key": "STLA", "name": "Stellantis", "sub": "vendredi 18 déc. · ≈ 2,50 €", "pct": "≈ −5 %", "up": False, "size": "big", "y": 1480, "at_word": 0},
  {"type": "source", "text": "2,504 € (−4,88 %) en séance · " + BOU}])
t = cur()
beat(scr(3),
 [{"type": "screen_duo",
   "a": {"kicker": "STELLANTIS", "logo": "STLA", "value_to": 7.4, "decimals": 1, "suffix": " Md€", "color": "red", "desc": "valeur en Bourse · 16 déc. · " + ABC},
   "b_at_word": w(t, "Renault"),
   "b": {"kicker": "RENAULT", "logo": "RNO", "value_to": 7.9, "decimals": 1, "suffix": " Md€", "color": "gold", "desc": "valeur en Bourse · " + GF}}])
t = cur()
beat(scr(4),
 [{"type": "screen_counter", "logo": "STLA", "kicker": "STELLANTIS AU SOMMET · MARS 2024", "value_from": 0, "value_to": 80, "decimals": 0, "prefix": "> ", "suffix": " Md€",
   "color": "gold", "pill": "PRÈS DE −90 % DEPUIS", "desc": "valeur en Bourse · " + ABC + " · " + BFM}])
t = cur()
beat(two("5", "voitures"),
 [{"type": "tickers", "title": "VÉHICULES VENDUS EN 2025", "rows": [
    {"key": "STLA", "name": "Stellantis", "pct": "5,5 millions", "up": True, "at_word": w(t, "vend")},
    {"key": "RNO", "name": "Renault", "pct": "2,34 millions", "up": True, "at_word": w(t, "Renault")}]},
  {"type": "source", "text": ABC + " · " + BFM}])
t = cur()
beat(two("6", "investisseurs"),
 [{"type": "bigtitle", "lines": ["QUI FAIT FUIR", "LES INVESTISSEURS ?"], "at_word": 0},
  {"type": "stock", "key": "STLA", "name": "Stellantis", "sub": "−72 % depuis janvier", "size": "big", "y": 1480, "at_word": 1}])
t = cur()
beat(clip(7), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(two("8", "arrêt"),
 [{"type": "bigtitle", "lines": ["9 USINES", "À L'ARRÊT"], "at_word": w(t, "neuf")},
  {"type": "source", "text": "Amérique du Nord · 1 à 8 semaines début 2027 · " + SI + " · " + ABC}])
t = cur()
beat(scr(9),
 [{"type": "screen_counter", "logo": "STLA", "kicker": "TRÉSORERIE BRÛLÉE · 9 MOIS", "value_from": 0, "value_to": 4.9, "decimals": 1, "suffix": " Md€",
   "color": "red", "pill": "FLUX DE TRÉSORERIE NÉGATIF", "desc": GF + " · " + SI}])
t = cur()
beat(two("10", "fournisseurs"),
 [{"type": "news", "at_word": 0, "left": "BLOOMBERG", "right": "17 DÉC. 2026", "tag": "STELLANTIS",
   "headline": "Paiements repoussés à au moins quatre fournisseurs, jusqu'au début de 2027",
   "highlight": "au moins quatre fournisseurs", "sub": "dont une facture de 50 M€ · Bloomberg via " + BFM}])
t = cur()
beat(two("11", "dégradent"),
 [{"type": "tickers", "title": "OBJECTIFS DE COURS · DÉCEMBRE", "rows": [
    {"name": "Barclays", "pct": "10 € → 2,60 €", "up": False, "at_word": w(t, "Barclays")},
    {"name": "RBC", "pct": "3 € → 2 €", "up": False, "at_word": w(t, "RBC")},
    {"name": "UBS", "pct": "vendre · 2,80 €", "up": False, "at_word": w(t, "UBS")}]},
  {"type": "source", "text": SI + " · " + GF}])
t = cur()
beat(clip(12),
 [{"type": "news", "at_word": 0, "left": "STELLANTIS", "right": "17 DÉC. 2026", "tag": "COMMUNIQUÉ",
   "headline": "« L'entreprise n'envisage pas d'augmentation de capital »",
   "highlight": "pas d'augmentation de capital", "sub": "publié peu avant la clôture · " + BFM + " 17h21"},
  {"type": "stock", "key": "STLA", "name": "Stellantis", "sub": "communiqué du 17 déc.", "y": 1500, "at_word": w(t, "Stellantis")}])
t = cur()
beat(two("13", "dégradé"),
 [{"type": "stock", "key": "RNO", "name": "Renault", "sub": "Bank of America : « sous-performance »", "size": "big", "y": 1480, "at_word": w(t, "Renault")},
  {"type": "source", "text": "conditions industrielles jugées en dégradation en 2027 · " + ABC}])
t = cur()
beat(clip(14),
 [{"type": "bigtitle", "lines": ["LA MENACE", "CHINOISE"], "at_word": w(t, "menace")},
  {"type": "source", "text": "concurrence chinoise citée pour les deux groupes · " + ABC + " · " + GF}])
t = cur()
beat(two("15", "RBC"),
 [{"type": "ticket", "at_word": 0, "title": "STELLANTIS · 2027", "subtitle": "Le prochain test",
   "rows": [["Promesse", "cash positif", "STLA"], ["Arrêts d'usines", "début 2027"]], "total": ["RBC", "en doute"]},
  {"type": "source", "text": "objectif réaffirmé fin oct. · " + SI + " · RBC : abandon jugé probable · " + BFM}])
t = cur()
beat(two("16", "pire"),
 [{"type": "bigtitle", "lines": ["LE FOND…", "OU LE PIRE ENCORE ?"], "at_word": 1}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Stellantis : la chute décortiquée à froid, sans panique",
   "imgs": ["tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "REJOINS LA FAMILLE"}],
 cta="long", endcard={"duration": 1.8, "button": "REJOINS LA FAMILLE", "small": "Telegram gratuit · lien en bio"})

spec = {"id": "ep119_stellantis_renault", "date_label": "18 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "bignum", "hook_formula": "chiffre choc",
 "cta_angle": "Les chutes comme celle-ci, on les décortique à froid, sans panique",
 "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": [
  "https://www.zonebourse.com/actualite-bourse/avis-d-analystes-du-jour-encore-une-degradation-sur-stellantis-ce7850ddd18bf624",
  "https://www.optionfinance.fr/info-financiere-en-continu/d/2026-12-18-avis-danalystes-france-trois-biotechs-et-stellantis-pour-terminer-la-semaine.html",
  "https://www.boursorama.com/bourse/actualites/les-valeurs-a-suivre-a-paris-et-en-europe-072e64099e135e5eca22b1ed601daec2",
  "https://www.boursorama.com/bourse/actualites/l-europe-ouvre-indecise-apres-ses-gains-de-la-veille-9665ff7b0993c0c924441f7c6fba5964",
  "https://www.abcbourse.com/marches/stellantis-s-effondre-en-bourse-et-vaut-desormais-moins-que-renault_707752",
  "https://www.tradingsat.com/stellantis-NL00150001Q9/actualites/stellantis-a-l-agonie-en-bourse-72-en-2026-stellantis-ecarte-une-augmentation-de-capital-et-le-titre-respire-un-peu-1175891.html",
  "https://www.gurufocus.com/news/9261396/stellantis-stock-just-lost-its-crown-to-a-much-smaller-rival",
  "https://stablecoininsider.org/why-is-stellantis-stock-down/"],
 "broll_credits": "broll_credits.json", "beats": [B[i] for i in ORDER]}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats ok")
