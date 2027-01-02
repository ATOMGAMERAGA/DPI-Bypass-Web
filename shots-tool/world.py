# Aynı noktalardan 8-10 saniyede bir, 16 kez: GitHub dışındaki ağlarda da yanıtsız kalan var mı?
import json, time, urllib.request, urllib.parse
def get(u):
    return json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"Accept": "application/json", "User-Agent": "curl/8"}), timeout=25))
base = get("https://check-host.net/check-http?" + urllib.parse.urlencode({"host": "https://dpi.atomland.xyz/robots.txt", "max_nodes": 70}))
nodes = {n: f"{v[1]}/{v[2]} {v[4]}" for n, v in base["nodes"].items() if v[1] != "Iran"}
ids = [base["request_id"]]
for _ in range(15):
    time.sleep(9)
    try: ids.append(get("https://check-host.net/check-http?" + urllib.parse.urlencode([("host", "https://dpi.atomland.xyz/robots.txt")] + [("node", n) for n in nodes]))["request_id"])
    except Exception as e: print("istek", e)
time.sleep(30)
tally = {n: "" for n in nodes}
for i in ids:
    try: r = get(f"https://check-host.net/check-result/{i}")
    except Exception as e: print("sonuc", e); continue
    for n in nodes:
        v = r.get(n); tally[n] += "." if v and v[0] and v[0][0] == 1 else ("?" if v is None else "X")
print(len(ids), "tur")
for n in sorted(nodes, key=lambda n: -tally[n].count("X")): print(tally[n], nodes[n])
