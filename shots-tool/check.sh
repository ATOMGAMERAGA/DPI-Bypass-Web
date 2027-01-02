#!/usr/bin/env bash
H=dpi.atomland.xyz
echo "## makine: $(curl -s -m 8 https://api.ipify.org)"
echo "## DNS"
for s in 8.8.8.8 1.1.1.1 9.9.9.9; do for t in A AAAA CNAME HTTPS; do echo "$s $t: $(dig +time=4 +tries=1 +short @$s $H $t | tr '\n' ' ')"; done; done
for t in NS SOA DS DNSKEY CAA A AAAA; do echo "atomland.xyz $t: $(dig +short @8.8.8.8 atomland.xyz $t | tr '\n' ' ')"; done
for ns in $(dig +short @8.8.8.8 atomland.xyz NS); do for t in A AAAA; do echo "$ns $t: $(dig +time=4 +tries=1 @$ns $H $t | grep -E 'status|^dpi' | tr '\n' ' ')"; done; done
echo "## sertifika"
timeout 15 openssl s_client -connect $H:443 -servername $H -showcerts </dev/null 2>/dev/null | grep -E 's:|i:|Verify|Protocol|NotAfter' 
echo "## site haritasi"
for u in "" "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)"; do for p in /sitemap.xml /robots.txt / /windows/; do for v in --http1.1 --http2; do
  printf '%s %s %.20s: ' "$p" "$v" "${u:-curl}"; curl -s -m 15 $v ${u:+-A "$u"} -H 'Accept-Encoding: gzip, deflate, br' -o /tmp/b -D /tmp/h -w '%{http_code} %{content_type} %{size_download}B baglanti=%{time_connect} toplam=%{time_total} yonlendirme=%{num_redirects}\n' https://$H$p; done; done; done
curl -s -m 15 -D - https://$H/sitemap.xml -o /tmp/s.xml; python3 -c "import xml.dom.minidom as m;d=m.parse('/tmp/s.xml');print('XML gecerli,',len(d.getElementsByTagName('loc')),'adres')"; head -c 60 /tmp/s.xml | xxd | head -3
curl -s -m 15 -I http://$H/sitemap.xml
echo "## yol"; (timeout 60 sudo traceroute -T -p 443 -n -w 2 -q 2 -m 25 $H || true) 2>&1 | tail -25
