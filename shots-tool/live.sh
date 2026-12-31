#!/usr/bin/env bash
# Bağlantıların neden bazen yanıtsız kaldığını arar. TS=0 olan makinelerde TCP zaman damgası kapalıdır.
[ "$TS" = 0 ] && sudo sysctl -qw net.ipv4.tcp_timestamps=0
ip=$(getent ahostsv4 dpi.atomland.xyz | awk '{print $1; exit}')
sudo timeout 62 tcpdump -nn -l -i any "host $ip and (tcp[tcpflags] & (tcp-syn|tcp-rst) != 0 or icmp)" > dump.txt 2>/dev/null &
cat > try.py <<'P'
import socket, sys, time, threading
ip, port, n, gap = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), float(sys.argv[4]); out = []
def one(i):
    t = time.time(); s = socket.socket(); s.settimeout(9)
    try: s.connect((ip, port)); r = 'ok'
    except Exception as e: r = type(e).__name__
    out.append((i, r, time.time() - t, s.getsockname()[1] if r == 'ok' else 0)); s.close()
ts = []
for i in range(n): x = threading.Thread(target=one, args=(i,)); x.start(); ts.append(x); time.sleep(gap)
[x.join() for x in ts]; ok = [o for o in out if o[1] == 'ok']
print(f"{len(ok)}/{n} bağlandı, 0.9 s üstü {sum(o[2] > .9 for o in ok)}, bağlanmayan sıra {sorted(o[0] for o in out if o[1] != 'ok')}")
P
( python3 try.py $ip 443 50 1 > a.txt ) & ( python3 try.py "$(getent ahostsv4 donanimhaber.com | awk '{print $1; exit}')" 443 50 1 > b.txt ) & ( ping -c 40 -i 1 -q $ip | tail -2 > c.txt ) &
sleep 61; wait
{ echo "zaman damgası: $TS"; echo -n "site: "; cat a.txt; echo -n "kıyas: "; cat b.txt; cat c.txt
echo "SYN giden: $(grep -c 'Flags \[S\]\|Flags \[SEW\]' dump.txt), SYN-ACK gelen: $(grep -c 'Flags \[S.\|S\.E' dump.txt), RST gelen: $(grep "$ip.443 >" dump.txt | grep -c 'Flags \[R')", ICMP: $(grep -c ICMP dump.txt)
r=$(echo $ip | awk -F. '{print $4"."$3"."$2"."$1}'); dig +short TXT $r.origin.asn.cymru.com; a=$(dig +short TXT $r.origin.asn.cymru.com | tr -d '"' | awk '{print $1; exit}'); dig +short TXT AS$a.asn.cymru.com; } > shots/log.txt 2>&1
rm -f try.py ?.txt dump.txt; exit 0
