import json, sys, os
sys.path.insert(0, '/home/claude/kit/engine')
from build_timeline import tokens
EP = 'ep93_iata_kerosene'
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

II = "Idéal Investisseur · 8 déc. 2026"
AFP = "AFP (Boursorama) · 8 déc. 2026"
RTR = "Reuters (Boursorama) · 8 déc. 2026"
NAT = "The National · 8 déc. 2026"
FMT = "Reuters (FMT) · 8 déc. 2026"

t = "2,70 dollars. C'est le bénéfice par passager prévu pour les compagnies aériennes en 2027."
beat(t, "Moins de trois dollars... C'est le bénéfice par passager prévu pour les compagnies aériennes en deux mille vingt-sept.",
     {"shots": [clip("0"), dict(clip("0b"), at_word=w(t, "compagnies"))]},
     [{"type": "date", "text": "MARDI 8 DÉCEMBRE 2026", "until_beat": 0},
      {"type": "hook_bignum", "value_to": 2, "prefix": "", "suffix": ",70 $", "unit": "DE BÉNÉFICE PAR PASSAGER",
       "label": "Prévision IATA pour 2027 · publiée ce mardi", "logos": ["RYAAY", "AIR", "BA", "AAL"], "reveal_at_word": w(t, "compagnies"), "count_dur": 0.9}])

t = "C'est la prévision choc publiée ce mardi à Genève par l'IATA, qui réunit 386 compagnies."
beat(t, "C'est la prévision choc publiée ce mardi à Genève, par l'I.A.T.A., qui réunit près de quatre cents compagnies.",
     clip("1"),
     [{"type": "news", "at_word": 0, "left": "IATA · GENÈVE", "right": "8 DÉC. 2026", "tag": "AÉRIEN",
       "headline": "Les bénéfices des compagnies aériennes mondiales s'effondrent à cause du kérosène",
       "highlight": "s'effondrent", "sub": f"{RTR} · {AFP}"}])

t = "Et ce n'est pas le pire."
beat(t, "Et ce n'est pas le pire.", clip("2"),
     [{"type": "bigtitle", "lines": ["ET CE N'EST", "PAS LE PIRE"], "at_word": 0}])

t = "L'an prochain, leurs bénéfices vont fondre de 36 %, à 13,9 milliards de dollars."
beat(t, "L'an prochain, leurs bénéfices vont fondre de trente-six pour cent... à près de quatorze milliards de dollars.",
     scr("3"),
     [{"type": "screen_counter", "kicker": "BÉNÉFICES 2027 · EN MD$", "value_from": 21.6, "value_to": 13.9, "decimals": 1, "prefix": "", "suffix": "", "color": "red", "pill": "−36 % EN UN AN", "desc": f"Prévision IATA · {AFP} · {NAT}"}])

t = "En 2025, ils dépassaient encore 45 milliards."
beat(t, "En deux mille vingt-cinq, ils dépassaient encore quarante-cinq milliards.",
     scr("4"),
     [{"type": "screen_duo", "a": {"kicker": "BÉNÉFICES 2025 · EN MD$", "value_to": 45, "decimals": 0, "prefix": "", "suffix": "", "color": "gold", "desc": f"{RTR} · {FMT}"},
       "b_at_word": 0, "b": {"kicker": "PRÉVISION 2027 · EN MD$", "value_to": 13.9, "decimals": 1, "prefix": "", "suffix": "", "color": "red", "desc": "−69 % en deux ans"}}])

t = "Le coupable a un nom : le kérosène."
beat(t, "Le coupable a un nom... le kérosène.",
     {"shots": [clip("5"), dict(clip("5b"), at_word=w(t, "kérosène"))]},
     [{"type": "bigtitle", "lines": ["LE COUPABLE :", "LE KÉROSÈNE"], "at_word": w(t, "kérosène")}])

t = "En 2027, la facture de carburant du secteur atteindra un record : 438 milliards de dollars."
beat(t, "En deux mille vingt-sept, la facture de carburant du secteur atteindra un record... quatre cent trente-huit milliards de dollars.",
     scr("6"),
     [{"type": "screen_counter", "kicker": "CARBURANT 2027 · EN MD$", "value_from": 300, "value_to": 438, "decimals": 0, "prefix": "", "suffix": "", "color": "red", "pill": "RECORD HISTORIQUE · +18 % EN UN AN", "desc": f"Prévision IATA · {RTR} · {NAT}"}])

t = "Depuis mars, la guerre au Moyen-Orient et la fermeture du détroit d'Ormuz ont fait flamber son prix."
beat(t, "Depuis mars, la guerre au Moyen-Orient et la fermeture du détroit d'Ormuz ont fait flamber son prix.",
     clip("7"),
     [{"type": "source", "text": f"{AFP} · {RTR}"}])

t = "Alors, qui va payer la note ?"
beat(t, "Alors... qui va payer la note ?", clip("8"),
     [{"type": "bigtitle", "lines": ["QUI VA PAYER", "LA NOTE ?"], "at_word": 1}])

t = "Cette crise, je la suis en direct sur mon Telegram. Lien en bio."
beat(t, t.replace("Telegram", "Télégrame"), clip("9"),
     [{"type": "phone", "mode": "mini", "img": "tg_1eaa56f0.jpg", "bio_at_word": w(t, "bio")}], cta="short")

t = "En partie, c'est toi qui vas payer."
beat(t, "En partie... c'est toi qui vas payer.", clip("10"),
     [{"type": "bigtitle", "lines": ["EN PARTIE :", "C'EST TOI"], "at_word": w(t, "toi")}])

t = "D'habitude, les compagnies font payer environ la moitié de leurs hausses de coûts sur le prix des billets."
beat(t, "D'habitude, les compagnies font payer environ la moitié de leurs hausses de coûts, sur le prix des billets.",
     scr("11"),
     [{"type": "screen_counter", "kicker": "HAUSSE DES COÛTS RÉPERCUTÉE", "value_from": 0, "value_to": 50, "decimals": 0, "prefix": "≈ ", "suffix": " %", "color": "red", "pill": "SUR LE PRIX DE TON BILLET", "desc": f"Moyenne historique selon l'IATA · {RTR} · {FMT}"}])

t = "Ryanair a déjà prévenu : moins de vols, et des billets qui pourraient monter."
beat(t, "Raïanère a déjà prévenu... moins de vols, et des billets qui pourraient monter.",
     clip("12"),
     [{"type": "stock", "key": "RYAAY", "name": "Ryanair", "sub": "Michael O'Leary a déjà prévenu", "y": 1480, "at_word": 0},
      {"type": "source", "text": f"{RTR} · {FMT}"}])

t = "Parce qu'avec une marge nette de 1,1 %, le secteur n'a presque plus de coussin."
beat(t, "Parce qu'avec une marge nette d'à peine un pour cent, le secteur n'a presque plus de coussin.",
     scr("13"),
     [{"type": "screen_duo", "a": {"kicker": "MARGE NETTE 2026", "value_to": 1.8, "decimals": 1, "prefix": "", "suffix": " %", "color": "gold", "desc": "Prévision IATA"},
       "b_at_word": w(t, "marge"), "b": {"kicker": "MARGE NETTE 2027", "value_to": 1.1, "decimals": 1, "prefix": "", "suffix": " %", "color": "red", "desc": f"{AFP} · {NAT}"}}])

t = "Et les faillites ont commencé : une compagnie américaine en mai, une espagnole en novembre."
beat(t, "Et les fayites... ont déjà commencé... une compagnie américaine en mai, une espagnole en novembre.",
     clip("14"),
     [{"type": "news", "at_word": 0, "left": "IATA", "right": "8 DÉC. 2026", "tag": "FAILLITES",
       "headline": "« Une menace pour la survie de compagnies, mais aussi de liaisons »",
       "highlight": "menace pour la survie", "sub": f"Marie Owens Thomsen, économiste en chef · {AFP}"}])

t = "Même Airbus et Boeing sont à la peine : plus de 18 000 avions attendent encore d'être livrés."
beat(t, "Même Airbus et Boeing sont à la peine... plus de dix-huit mille avions attendent encore d'être livrés.",
     scr("15"),
     [{"type": "screen_logos", "kicker": "AVIONS EN ATTENTE DE LIVRAISON", "value_from": 0, "value_to": 18000, "decimals": 0, "prefix": "+ de ", "suffix": "", "color": "gold", "pill": "≈ 30 % DE LA FLOTTE EN SERVICE", "keys": ["AIR", "BA"], "desc": f"{RTR} · {FMT}"}])

t = "Alors, simple trou d'air… ou la fin des billets pas chers ?"
beat(t, "Alors... simple trou d'air... ou la fin des billets pas chers ?",
     clip("17"),
     [{"type": "bigtitle", "lines": ["TROU D'AIR, OU FIN", "DES BILLETS PAS CHERS ?"], "at_word": 1}])

t = ("La prochaine secousse, tu veux la subir ou la voir venir ? Sur mon canal Telegram gratuit : "
     "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. "
     "Plus de 22 000 personnes y sont déjà. Accès gratuit, lien en bio.")
say = ("La prochaine secousse... tu veux la subir, ou la voir venir ? Sur mon canal Télégrame gratuit : "
       "l'actu géopolitique et financière décortiquée, mes analyses d'actions détaillées et mes opportunités en temps réel. "
       "Plus de vingt-deux mille personnes y sont déjà. Accès gratuit, lien en bio.")
beat(t, say, {"blur_prev": True},
     [{"type": "cta_telegram", "notif": "Kérosène record : ce que ça change pour tes billets d'avion", "imgs": ["tg_38e4f34b.jpg", "tg_3435c02c_top.jpg", "tg_1eaa56f0.jpg"],
       "subs": 22760, "subs_at_word": w(t, "22"), "bio_at_word": w(t, "bio"), "button": "ACCÈS GRATUIT"}],
     cta="long", endcard={"duration": 1.8, "button": "ACCÈS GRATUIT", "small": "Telegram gratuit · lien en bio"})

spec = {"id": EP, "date_label": "8 décembre 2026", "brand": "Invest Family Fr", "hook_type": "bignum", "hook_formula": "chiffre choc",
        "cta_angle": "La prochaine secousse, tu veux la subir ou la voir venir ?", "cta_type": "notif_scroll",
        "voice": {"engine": "supertonic", "voice": "sid 6", "speed": 1.16, "note": "Hedra : 1 crédit restant"},
        "sources": ["https://www.boursorama.com/bourse/actualites/les-benefices-des-compagnies-aeriennes-mondiales-s-effondrent-en-raison-des-couts-record-du-kerosene-selon-l-iata-0b9e2228c9d6db51c86c79e3d6f7fd9a",
                    "https://www.boursorama.com/actualite-economique/actualites/toujours-plus-de-passagers-dans-les-avions-mais-un-benefice-minimal-en-2027-1fa2ca95179a7011234648de5454baf6",
                    "https://thenationalnews.com/business/2026/12/08/airline-profits-to-drop-by-more-than-a-third-as-fuel-bill-hits-record",
                    "https://www.freemalaysiatoday.com/category/business/2026/12/08/global-airline-profits-tumble-on-record-jet-fuel-costs-says-iata"],
        "broll_credits": "broll/credits.json", "beats": B}
json.dump(spec, open(f'{D}/spec.json', 'w'), ensure_ascii=False, indent=1)
print(len(B), "beats", sum(len(b['say'].split()) for b in B), "mots")
