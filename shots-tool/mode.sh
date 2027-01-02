#!/usr/bin/env bash
# Aynı tempoda farklı biçimlerde bağlanır; hangisinin yanıtsız kaldığını bulur.
M=$1; S=https://dpi.atomland.xyz/robots.txt; ok=0; bad=0
echo "makine $(curl -s -m 8 https://api.ipify.org) bicim $M"
sudo timeout 330 tcpdump -i any -nn -tt "host 166.1.5.85 and tcp[tcpflags] & (tcp-syn|tcp-rst|tcp-fin) != 0" > shots/dump.txt 2>/dev/null &
if [ "$M" = tekbaglanti ]; then
python3 - <<'P'
import http.client, time
c = http.client.HTTPSConnection("dpi.atomland.xyz", timeout=10); ok = bad = 0
for i in range(25):
    try: c.request("GET", "/robots.txt"); r = c.getresponse(); r.read(); ok += r.status == 200
    except Exception as e: bad += 1; print(i, type(e).__name__); c.close()
    time.sleep(8)
print("SONUC tek baglanti", ok, "acildi", bad, "acilmadi")
P
exit; fi
for i in $(seq 1 16); do
  X=(); U=$S
  case $M in
    kiyas) U=https://www.donanimhaber.com/robots.txt;;
    smp) U=https://smp.atomland.xyz/;;
    http80) U=http://dpi.atomland.xyz/robots.txt;;
    port) X=(--local-port $((20000 + i * 37)));;
    http11) X=(--http1.1);;
    tcp) timeout 10 bash -c 'exec 3<>/dev/tcp/166.1.5.85/443' 2>/dev/null && ok=$((ok+1)) || { bad=$((bad+1)); echo "$i yok"; }; sleep 8; continue;;
  esac
  R=$(curl -s -m 10 "${X[@]}" -o /dev/null -w '%{http_code} port=%{local_port} baglanti=%{time_connect} tls=%{time_appconnect} toplam=%{time_total}' "$U"); C=$?
  [ $C = 0 ] && ok=$((ok+1)) || bad=$((bad+1)); echo "$i $(date +%T) cikis=$C $R"
  sleep $([ "$M" = seyrek ] && echo 20 || echo 8)
done
echo "SONUC $M: $ok acildi, $bad acilmadi"
