#!/usr/bin/env bash
# Bağlantı kurulamıyorsa sorun nerede: bu site mi, sunucu mu, bu makinenin ağı mı?
cat > /tmp/try.py <<'P'
import socket, sys, time, threading, collections
name, host, port, count, gap = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), float(sys.argv[5])
ip = socket.gethostbyname(host); out = []; lock = threading.Lock()
def one(i):
    t = time.time(); s = socket.socket(); s.settimeout(9)
    try: s.connect((ip, port)); r = 'ok'
    except Exception as e: r = type(e).__name__
    with lock: out.append((i, r, time.time() - t))
    s.close()
ts = []
for i in range(count):
    x = threading.Thread(target=one, args=(i,)); x.start(); ts.append(x); time.sleep(gap)
for x in ts: x.join()
ok = sorted(t for _, r, t in out if r == 'ok'); bad = sorted(i for i, r, _ in out if r != 'ok')
slow = sum(t > .9 for t in ok)
print(f"{name}: {len(ok)}/{count} bağlandı, {slow} tanesi yavaş, orta {ok[len(ok)//2]*1000:.0f} ms, bağlanmayan sıra: {bad}" if ok else f"{name}: hiç bağlanmadı")
P
( python3 /tmp/try.py "site 443, yarım saniyede bir" dpi.atomland.xyz 443 80 .5 > a.txt 2>&1 ) &
( python3 /tmp/try.py "aynı sunucu 80" dpi.atomland.xyz 80 80 .5 > b.txt 2>&1 ) &
( python3 /tmp/try.py "aynı sunucu, Atom Remote" smp.atomland.xyz 443 80 .5 > c.txt 2>&1 ) &
( python3 /tmp/try.py "kıyas example.com" example.com 443 80 .5 > d.txt 2>&1 ) &
( python3 /tmp/try.py "kıyas donanimhaber.com" donanimhaber.com 443 40 1 > e.txt 2>&1 ) &
( sleep 48; python3 /tmp/try.py "site 443, 2 saniyede bir" dpi.atomland.xyz 443 12 2 ) > f.txt 2>&1 &
wait; { date -u; cat a.txt b.txt c.txt d.txt e.txt f.txt; } > shots/log.txt; rm -f ?.txt; exit 0
