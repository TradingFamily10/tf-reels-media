import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep131_bassora_brent'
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
GO = "Global Oil Shock · 22 déc. 2026"; NT = "Reuters via Nation Thailand · 22 déc. 2026"; TN = "The National · 22 déc. 2026"; EB = "Eurasia Business News · 23 déc. 2026"

t = cur()
beat(two("0", "baril"),
 [{"type": "hook_bignum", "value_to": 94, "prefix": "≈ ", "suffix": " $", "unit": "LE BARIL DE BRENT",
   "label": "+3,6 % mardi 22 déc. · clôture 93,90 $", "logos": ["BRENT"], "reveal_at_word": w(t, "baril"), "count_dur": 1.0},
  {"type": "source", "text": GO + " · " + NT}])
t = cur()
beat(clip("1"),
 [{"type": "news", "at_word": 0, "left": "IRAK", "right": "22 DÉC. 2026", "tag": "PÉTROLIERS",
   "headline": "Un pétrolier sous pavillon panaméen touché par un projectile dans le port de Bassora",
   "highlight": "port de Bassora", "sub": TN + " · " + GO}])
t = cur()
beat(clip("2"),
 [{"type": "bigtitle", "lines": ["UN DRONE SUR", "LA PASSERELLE"], "at_word": w(t, "drone")},
  {"type": "source", "text": "tanker Trident 9, eaux irakiennes · engin non explosé trouvé à bord · " + GO}])
t = cur()
beat(scr("3"),
 [{"type": "screen_counter", "logo": "BRENT", "kicker": "BRENT · CLÔTURE 22 DÉC.", "value_from": 80, "value_to": 93.90, "decimals": 2,
   "prefix": "", "suffix": " $", "color": "green", "pill": "+3,6 % · 5E HAUSSE D'AFFILÉE", "desc": "plus haute clôture depuis le 2 déc. · " + GO + " · " + NT}])
t = cur()
beat(scr("4"),
 [{"type": "screen_duo", "a": {"kicker": "BRENT · 15 DÉC. 2026", "logo": "BRENT", "value_to": 82.61, "decimals": 2, "suffix": " $", "color": "cyan", "desc": "plus bas depuis 4 mois · " + NT},
   "b_at_word": w(t, "semaine"), "b": {"kicker": "BRENT · 22 DÉC. 2026", "logo": "BRENT", "value_to": 93.90, "decimals": 2, "suffix": " $", "color": "green", "desc": "+11 $ en une semaine · " + NT}}])
t = cur()
beat(clip("5"), [{"type": "bigtitle", "lines": ["POURQUOI ÇA FAIT", "PLUS PEUR ?"], "at_word": w(t, "peur")}])
t = cur()
beat(clip("6"), [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")
t = cur()
beat(scr("7"),
 [{"type": "screen_counter", "kicker": "PÉTROLIERS FRAPPÉS", "value_from": 0, "value_to": 4, "decimals": 0,
   "prefix": "au moins ", "suffix": "", "color": "red", "pill": "CETTE SEMAINE · IRAK ET ÉMIRATS", "desc": "+ un tanker touché au terminal saoudien de Jazan dimanche · " + NT + " · " + TN}])
t = cur()
beat(clip("8"),
 [{"type": "stock", "key": "ARAMCO", "name": "Saudi Aramco", "sub": "sites visés selon les Houthis · non confirmé par Riyad", "size": "big", "y": 1480, "at_word": w(t, "Aramco")},
  {"type": "source", "text": GO + " · " + NT}])
t = cur()
beat(scr("9"),
 [{"type": "screen_counter", "logo": "USD", "kicker": "RÉSERVE STRATÉGIQUE US", "value_from": 300, "value_to": 259.4, "decimals": 1,
   "suffix": " M", "color": "red", "pill": "BARILS · PLUS BAS DEPUIS 1982", "desc": "−3,7 M de barils sur la semaine · " + GO}])
t = cur()
beat(scr("10"),
 [{"type": "screen_counter", "logo": "ARAMCO", "kicker": "EXPORTS SAOUDIENS · OCTOBRE", "value_from": 0, "value_to": 6.27, "decimals": 2,
   "suffix": " M", "color": "gold", "pill": "BARILS / JOUR · +16,5 % SUR UN MOIS", "desc": "plus haut depuis février · JODI via " + TN}])
t = cur()
beat(clip("11"), [{"type": "bigtitle", "lines": ["TOUT SE JOUE", "À LA POMPE"], "at_word": w(t, "pompe")}])
t = cur()
beat(clip("12"),
 [{"type": "news", "at_word": 0, "left": "FRANCE", "right": "22 DÉC. 2026", "tag": "CARBURANT",
   "headline": "La France envisage de prolonger l'aide sur le prix des carburants au-delà du 31 janvier",
   "highlight": "au-delà du 31 janvier", "sub": TN}])
t = cur()
beat(clip("13"), [{"type": "bigtitle", "lines": ["L'INFLATION", "REVIENT ?"], "at_word": w(t, "inflation")}])
t = cur()
beat(clip("14"),
 [{"type": "ticket", "at_word": 0, "title": "MERCREDI 23 DÉCEMBRE", "subtitle": "heure de Paris",
   "rows": [["14h30", "inflation PCE US · +3,7 % attendu", "USD"], ["16h30", "stocks de pétrole US", "BRENT"], ["Jeu. 24", "Wall Street écourtée", "USD"]],
   "total": ["Ven. 25", "Wall Street fermée"]},
  {"type": "source", "text": EB + " · " + GO}])
t = cur()
beat(two("15", "choc"), [{"type": "bigtitle", "lines": ["FRISSON OU", "CHOC PÉTROLIER ?"], "at_word": w(t, "frisson")}])
t = cur()
beat({"blur_prev": True},
 [{"type": "cta_telegram", "notif": "Bassora : pourquoi le baril s'emballe",
   "imgs": ["tg_1eaa56f0.jpg", "tg_3435c02c_top.jpg"], "subs": 22760,
   "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
 cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "23 décembre 2026", "brand": "Invest Family Fr",
 "hook_type": "bignum", "hook_formula": "le jour où",
 "cta_angle": "Un drone sur un pétrolier, et c'est ton plein qui bouge",
 "cta_type": "notif_scroll",
 "voice": {"engine": "hedra", "voice": "Clément 2", "model": "elevenlabs-v3", "speed": 1.08},
 "sources": [
  "https://globaloilshock.com/en/news/brent-crude-price-tankers-hit-iraq-uae-22-december-2026/",
  "https://www.nationthailand.com/news/world/40074950",
  "https://www.thenationalnews.com/business/energy/2026/12/22/brent-tops-93-as-tanker-attacks-spread-to-iraqs-basra/",
  "https://eurasiabusinessnews.com/2026/12/23/stock-market-today-december-22-2026-chip-export-curbs-and-nvidia-downgrade-end-wall-streets-winning-streak/"],
 "broll_credits": "broll_credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats ok")
