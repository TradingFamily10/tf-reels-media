"""Récupère les bougies des 40 marchés, aux mêmes sources que la plateforme Trading Family
(Binance, Hyperliquid dex xyz, gTrade), en D1 / H4 / H1 / M15."""
import json, time, sys, os
import urllib.request

OUT = os.path.join(os.path.dirname(__file__), 'data')
os.makedirs(OUT, exist_ok=True)

MARCHES = [
    # cryptos
    'BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'XRPUSDT', 'BNBUSDT',
    'HYPE', 'DOGE', 'ADA', 'LINK', 'LTC', 'SUI', 'AVAX',
    # forex
    'xyz:EUR', 'xyz:JPY', 'gt:AUDJPY', 'gt:USDCHF', 'gt:AUDUSD', 'gt:USDCAD', 'gt:NZDUSD',
    'gt:EURJPY', 'gt:GBPJPY', 'gt:EURGBP',
    # indices
    'xyz:XYZ100', 'xyz:SP500', 'gt:USA30', 'xyz:JP225',
    # matières premières
    'xyz:GOLD', 'xyz:SILVER', 'xyz:CL', 'xyz:BRENTOIL', 'xyz:NATGAS',
    # actions
    'xyz:NVDA', 'xyz:TSLA', 'xyz:AAPL', 'xyz:MSFT', 'xyz:META', 'xyz:AMZN', 'xyz:GOOGL', 'xyz:AMD', 'xyz:MU',
]
UT = {'1d': 86400000, '4h': 14400000, '1h': 3600000, '15m': 900000}
N = 700
GT_RES = {'15m': 15, '1h': 60, '4h': 240, '1d': '1D'}


def get(url, data=None):
    req = urllib.request.Request(url, data=json.dumps(data).encode() if data else None,
                                 headers={'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0'})
    for essai in range(4):
        try:
            with urllib.request.urlopen(req, timeout=25) as r:
                return json.loads(r.read())
        except Exception as e:
            err = e
            time.sleep(1.5 * (essai + 1))
    raise err


def bougies(m, ut, cat):
    now = int(time.time() * 1000)
    d = UT[ut]
    if m['src'] == 'bin':
        l = get(f"https://data-api.binance.vision/api/v3/klines?symbol={m['id']}&interval={ut}&limit={N}")
        return [{'t': k[0], 'o': float(k[1]), 'h': float(k[2]), 'l': float(k[3]), 'c': float(k[4]), 'v': float(k[5])} for k in l]
    if m['src'] == 'hl':
        l = get('https://api.hyperliquid.xyz/info',
                {'type': 'candleSnapshot', 'req': {'coin': m['id'], 'interval': ut, 'startTime': now - N * d, 'endTime': now}})
        return [{'t': k['t'], 'o': float(k['o']), 'h': float(k['h']), 'l': float(k['l']), 'c': float(k['c']), 'v': float(k['v'])} for k in l]
    # gTrade
    large = 1.1 if ut == '1d' else (1.6 if m['cat'] == 'fx' else 5.4)
    fin = now // 1000
    deb = fin - int(N * d * large / 1000)
    if ut == '1d':
        deb = fin - int(N * d * 1.5 / 1000)
    r = get(f"https://backend-pricing.eu.gains.trade/charts/{m['gi']}/{deb}/{fin}/{GT_RES[ut]}")
    out, der = [], -1
    for x in r.get('table', []):
        k = int(float(x['time']) // d * d)
        if not (k > der) or not (float(x['open']) > 0):
            continue
        der = k
        out.append({'t': k, 'o': float(x['open']), 'h': float(x['high']), 'l': float(x['low']), 'c': float(x['close']), 'v': None})
    return out[-N:]


def main():
    cat = {m['id']: m for m in json.load(open(os.path.join(os.path.dirname(__file__), 'catalogue.json')))}
    bilan = []
    for sym in MARCHES:
        m = cat[sym]
        for ut in UT:
            try:
                l = bougies(m, ut, cat)
                json.dump({'sym': sym, 'tk': m['tk'], 'nom': m.get('nom', ''), 'cat': m['cat'], 'src': m['src'],
                           'ut': ut, 'bougies': l}, open(os.path.join(OUT, f"{sym.replace(':', '_')}_{ut}.json"), 'w'))
                bilan.append((sym, ut, len(l)))
            except Exception as e:
                bilan.append((sym, ut, f'ERREUR {e}'))
            time.sleep(0.25)
    for b in bilan:
        if not isinstance(b[2], int) or b[2] < 400:
            print('!!', b)
    print('ok', sum(1 for b in bilan if isinstance(b[2], int)), '/', len(bilan))


if __name__ == '__main__':
    main()
