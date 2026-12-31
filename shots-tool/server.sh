#!/usr/bin/env bash
# Docker imajını gerçek GitHub'a karşı dener ve canlı sitenin sertifikasına bakar.
exec > >(tee shots/log.txt) 2>&1
docker build -q -t web site && docker run -d --name web -p 8080:80 web
sleep 3; echo "== açılışta"; curl -sI localhost:8080/indir/windows | grep -i "^HTTP\|^location"; curl -s localhost:8080/surum.json
for i in $(seq 1 30); do curl -s localhost:8080/surum.json | grep -q android && break; sleep 2; done
echo "== $((i * 2)) s sonra"; curl -s localhost:8080/surum.json
for os in windows android; do curl -sI "localhost:8080/indir/$os" | grep -i "^HTTP\|^location\|^cache"; curl -sIL "localhost:8080/indir/$os" | tr -d '\r' | grep -i "^HTTP\|^content-disp\|^content-length" | tail -3; done
curl -sI localhost:8080/windows | grep -i "^HTTP\|^location"; curl -s localhost:8080/robots.txt; docker logs web 2>&1 | grep -v "notice" | tail -8
docker inspect --format '{{.State.Health.Status}}' web
echo "== canlı site"
for p in / /robots.txt /sitemap.xml /windows/ /healthz; do curl -sS -o /dev/null -w "$p %{http_code} %{content_type} %{time_total}s sertifika:%{ssl_verify_result}\n" "https://dpi.atomland.xyz$p"; done
curl -sI http://dpi.atomland.xyz/ | grep -i "^HTTP\|^location"
echo | openssl s_client -connect dpi.atomland.xyz:443 -servername dpi.atomland.xyz 2>/dev/null | openssl x509 -noout -issuer -subject -dates
curl -s https://dpi.atomland.xyz/robots.txt; curl -s https://dpi.atomland.xyz/sitemap.xml | grep -c "<loc>"
true
