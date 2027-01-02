# Sunucu hangi ağlardan görünmüyor? Dünyadaki deneme noktalarına sorar, adresin yönlendirme kayıtlarına bakar.
import json, time, urllib.request, urllib.parse, socket
def get(u):
    r = urllib.request.Request(u, headers={"Accept": "application/json", "User-Agent": "curl/8"})
    return json.load(urllib.request.urlopen(r, timeout=25))
def ask(kind, host, label):
    try:
        q = get(f"https://check-host.net/check-{kind}?" + urllib.parse.urlencode({"host": host, "max_nodes": 70}))
        nodes = q["nodes"]; res = {}
        for _ in range(9):
            time.sleep(4); res = get(f"https://check-host.net/check-result/{q['request_id']}")
            if all(v is not None for v in res.values()): break
        bad = []; good = 0; none = 0
        for n, v in res.items():
            where = f"{nodes[n][1]}/{nodes[n][2]} {nodes[n][3]} {nodes[n][4]}"
            if v is None: none += 1; continue
            x = v[0]
            ok = (x and ((kind == "http" and x[0] == 1) or (kind == "tcp" and isinstance(x, dict) and "time" in x) or (kind == "ping" and x and x[0] and x[0][0] == "OK")))
            if ok: good += 1
            else: bad.append(where + " -> " + str(x)[:90])
        print(f"== {label}: {good} acildi, {len(bad)} acilmadi, {none} cevap vermeyen nokta"); [print("   ", b) for b in bad]
    except Exception as e: print("==", label, "HATA", e)
IP = "166.1.5.85"
for _ in range(3): ask("http", "https://dpi.atomland.xyz/sitemap.xml", "site haritasi https")
ask("tcp", f"{IP}:443", "443"); ask("tcp", f"{IP}:80", "80"); ask("tcp", f"{IP}:22", "22 (ssh)")
ask("http", "https://smp.atomland.xyz/", "ayni sunucu, Atom Remote")
ask("http", "https://atomland.xyz/", "baska sunucu, atomland.xyz")
for h in ("nerzen.com", "www.nerzen.com"):
    try: print(h, socket.gethostbyname(h))
    except Exception as e: print(h, e)
ask("http", "https://www.nerzen.com/", "nerzen.com")
ask("http", "https://www.donanimhaber.com/", "kiyas donanimhaber")
for path in ("prefix-overview", "routing-status", "rpki-validation", "visibility", "looking-glass", "prefix-routing-consistency"):
    try:
        u = f"https://stat.ripe.net/data/{path}/data.json?resource=166.1.5.0/24"
        if path == "rpki-validation": u = "https://stat.ripe.net/data/rpki-validation/data.json?resource=AS203545&prefix=166.1.5.0/24"
        d = get(u)["data"]
        if path == "looking-glass": d = {"rrc": len(d.get("rrcs", [])), "yollar": sorted({p["as_path"] for r in d["rrcs"] for p in r["peers"]}, key=len)[:12]}
        print("##", path, json.dumps(d)[:1500])
    except Exception as e: print("##", path, e)
