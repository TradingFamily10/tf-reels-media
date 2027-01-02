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
CX = json.load(open(f'{D}/cx.json'))
def clip(n): return {"clip": f"b{n}.mp4", "ss": CX.get(str(n)+"_ss", 1), "cx": CX.get(str(n), 0.5), "inset": 0}
def scr(n): return {"screen": True, "under": clip(n)}
B = []
def cur(): return T[len(B)][0]
def two(n, n2, word, k=0): t = cur(); return {"shots": [clip(n), dict(clip(n2), at_word=w(t, word, k))]}
def beat(bg, overlays, **kw):
    text, say = T[len(B)]; b = {"text": text, "say": say, "bg": bg, "overlays": overlays}; b.update(kw); B.append(b)

LB = "LB.ua · 1er janv. 2027"
EP = "EU Perspectives · 1er janv. 2027"
SE = "Serbia Energy · 1er janv. 2027"
OH = "Urgewald via O. Hallgrímsson · 30 déc. 2026"
# 0 hook breaking
t = cur()
beat(two("0", "0b", "pourtant"), [
    {"type": "date", "text": "SAMEDI 2 JANVIER 2027 · DERNIÈRES INFOS", "until_beat": 0},
    {"type": "breaking", "label": "DERNIÈRES INFOS", "lines": ["GNL RUSSE", "BANNI", "D'EUROPE"]},
    {"type": "stock", "key": "RUS", "name": "GNL russe · interdit dans l'UE", "sub": "depuis le 1er janv. 2027 · LB.ua", "size": "big", "y": 1520, "at_word": w(t, "pourtant")}])
# 1 news
t = cur()
beat(clip("1"), [{"type": "news", "at_word": w(t, "dernier"), "left": "UNION EUROPÉENNE · SANCTIONS", "right": "1/01",
    "tag": "GNL RUSSE", "headline": "Le dernier accès légal du GNL de Yamal aux ports européens se ferme", "highlight": "dernier accès légal",
    "sub": "fin des contrats à long terme · " + SE}])
# 2 counter 17 bcm
beat(scr("2"), [{"type": "screen_counter", "logo": "GNL", "kicker": "GNL RUSSE IMPORTÉ PAR L'UE", "value_from": 0, "value_to": 17, "decimals": 0,
    "prefix": "", "suffix": " Md m³", "color": "red", "pill": "PLUS QUE TOUTE L'ANNÉE 2021", "desc": "11 premiers mois de 2026 · " + LB}])
# 3 facture 10,3 Md€
beat(scr("3"), [{"type": "screen_counter", "logo": "RUS", "kicker": "PAYÉS AU PROJET YAMAL", "value_from": 0, "value_to": 10, "decimals": 0,
    "prefix": "", "suffix": " Md€", "color": "red", "pill": "≈ 10,3 MD€ · 3 MD€ DE PLUS QU'EN 2025", "desc": "11 premiers mois de 2026 · Razom We Stand via " + LB}])
# 4 France
t = cur()
beat(clip("4"), [{"type": "bigtitle", "lines": ["1ER CLIENT EUROPÉEN", "DE YAMAL : LA FRANCE"], "at_word": w(t, "Yamal")},
    {"type": "source", "text": "6,1 Mt en 11 mois, devant la Belgique · " + EP}])
# 5 boucle
t = cur()
beat(clip("5"), [{"type": "bigtitle", "lines": ["QUI VA PAYER", "LA NOTE ?"], "at_word": w(t, "qui")}])
# 6 CTA court
t = cur()
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": len(tokens(t)) - 1}], cta="short")
# 7 méthaniers vides
beat(scr("7"), [{"type": "screen_counter", "logo": "RUS", "kicker": "MÉTHANIERS YAMAL À VIDE", "value_from": 0, "value_to": 25, "decimals": 0,
    "prefix": "", "suffix": " / 29", "color": "red", "pill": "AU 29 DÉCEMBRE 2026", "desc": OH}])
# 8 TTF
t = cur()
beat(clip("8"), [{"type": "stock", "key": "TTF", "name": "Gaz TTF · 66,75 €", "sub": "par MWh · ouverture du 1er janv. 2027",
    "pct": "−20 % déc.", "up": False, "size": "big", "y": 1480, "at_word": w(t, "gaz")},
    {"type": "source", "text": "remonté au-dessus de 65 € le 31/12 · " + SE}])
# 9 réserves
beat(scr("9"), [{"type": "screen_counter", "logo": "TTF", "kicker": "STOCKS DE GAZ DE L'UE", "value_from": 0, "value_to": 54.7, "decimals": 1,
    "prefix": "", "suffix": " %", "color": "red", "pill": "24 DÉC. · RECORD 2021 : 54,7 %", "desc": "54,74 % contre 54,66 % en 2021 · " + LB}])
# 10 AIE
t = cur()
beat(clip("10"), [{"type": "news", "at_word": w(t, "prévient"), "left": "AGENCE INTERNATIONALE DE L'ÉNERGIE", "right": "HIVER",
    "tag": "ALERTE", "headline": "Les stocks européens pourraient tomber sous 10 % fin mars 2027", "highlight": "sous 10 %",
    "sub": "capacité utile · AIE via " + EP}])
# 11 USA 63 %
t = cur()
beat(clip("11"), [{"type": "tickers", "title": "QUI FOURNIT LE GNL DE L'UE ?", "rows": [
    {"name": "États-Unis", "key": "USD", "pct": "63 %", "at_word": w(t, "États-Unis"), "up": True},
    {"name": "Russie", "key": "RUS", "pct": "15 %", "at_word": w(t, "vient"), "up": False}]},
    {"type": "source", "text": "11 premiers mois de 2026 · " + LB}])
# 12 45 Md$
beat(scr("12"), [{"type": "screen_counter", "logo": "USD", "kicker": "GNL AMÉRICAIN PROPOSÉ À L'EUROPE", "value_from": 0, "value_to": 45, "decimals": 0,
    "prefix": "", "suffix": " Md$", "color": "gold", "pill": "SUR 13 ANS", "desc": LB}])
# 13 TotalEnergies
t = cur()
beat(clip("13"), [{"type": "stock", "key": "TTE", "name": "TotalEnergies", "sub": "actionnaire de Yamal LNG · ventes hors UE",
    "size": "big", "y": 1480, "at_word": 0},
    {"type": "source", "text": OH}])
# 14 30 septembre
t = cur()
beat(clip("14"), [{"type": "bigtitle", "lines": ["30 SEPTEMBRE 2027 :", "FIN DU GAZ PAR TUYAU"], "at_word": w(t, "septembre")},
    {"type": "source", "text": "Hongrie et Slovaquie contestent devant la CJUE · " + EP}])
# 15 question
beat(clip("15"), [{"type": "bigtitle", "lines": ["INDÉPENDANCE OU", "NOUVELLE", "DÉPENDANCE ?"], "at_word": 0}])
# 16 CTA long
t = cur()
beat({"blur_prev": True}, [{"type": "cta_telegram", "notif": "Gaz russe coupé : ce qui change pour ta facture cet hiver",
    "imgs": ["tg_3435c02c_top.jpg", "tg_38e4f34b.jpg", "tg_1eaa56f0.jpg"], "subs": 22760, "subs_at_word": w(t, "22"),
    "bio_at_word": len(tokens(t)) - 1, "button": "ENTRE DANS LE CANAL"}], cta="long",
    endcard={"duration": 1.2, "button": "ENTRE DANS LE CANAL", "small": "Telegram gratuit · lien en bio"})

spec = {"id": "ep161_gnl_russe", "date_label": "2 janvier 2027", "brand": "Invest Family Fr", "hook_type": "breaking",
  "hook_formula": "contre-intuitif", "cta_angle": "Ces bascules ne font jamais la une mais finissent sur ta facture : vois-les venir",
  "cta_type": "notif_scroll", "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
  "sources": ["https://en.lb.ua/news/2027/01/01/57112_eu_ban_russian_liquefied_natural.html",
              "https://euperspectives.eu/2027/01/eu-ends-russian-lng-imports/",
              "https://serbia-energy.eu/eu-closes-yamal-lngs-last-legal-route-as-ttf-opens-2027-at-nearly-e67-mwh/",
              "https://oskarhallgrimsson.substack.com/p/eu-russian-lng-ban-yamal-2027"],
  "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats")
