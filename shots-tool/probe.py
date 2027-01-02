# Sunucuya saniyede bir yeni bağlantı açar; hangisinin yanıtsız kaldığını zamanı ve çıkış portuyla yazar.
import socket, sys, time, threading, json
host = "dpi.atomland.xyz"
ip = socket.gethostbyname(host)
targets = [("site443", ip, 443), ("site80", ip, 80), ("example", "example.com", 443)]
n = int(sys.argv[1]) if len(sys.argv) > 1 else 150
rows = []; lock = threading.Lock(); t0 = time.time()
def one(name, h, p, port=0, wait=8):
    s = socket.socket(); s.settimeout(wait)
    try: s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    except Exception: pass
    st = time.time(); ok = False; err = ""
    try:
        if port: s.bind(("", port))
        s.connect((h, p)); ok = True
    except Exception as e: err = type(e).__name__
    took = time.time() - st
    try: lp = s.getsockname()[1]
    except Exception: lp = port
    s.close()
    with lock: rows.append(dict(t=round(st - t0, 1), to=name, port=lp, ok=ok, s=round(took, 3), err=err))
    return ok, lp
threads = []
for i in range(n):
    for name, h, p in targets:
        th = threading.Thread(target=one, args=(name, h, p)); th.start(); threads.append(th)
    time.sleep(1)
for th in threads: th.join()
for name, *_ in targets:
    r = [x for x in rows if x["to"] == name]; bad = [x for x in r if not x["ok"]]
    slow = [x for x in r if x["ok"] and x["s"] > 0.9]
    print(f"{name}: {len(bad)}/{len(r)} yanitsiz, {len(slow)} yavas; kotu anlar(sn): {[x['t'] for x in bad]}")
# Aynı çıkış portuyla yeniden dene: hep aynı port mu düşüyor?
bad = [x["port"] for x in rows if x["to"] == "site443" and not x["ok"]][:6]
good = [x["port"] for x in rows if x["to"] == "site443" and x["ok"]][:6]
time.sleep(65)
for label, ports in (("once dusen port", bad), ("once acilan port", good)):
    for p in ports:
        r = []
        for _ in range(2):
            st = time.time(); ok, _p = one("again", ip, 443, p, 5); r.append("acildi" if ok else "YANITSIZ"); time.sleep(0.3)
        print(label, p, r)
json.dump(rows, open(sys.argv[2], "w"))
