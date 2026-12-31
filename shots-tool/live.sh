#!/usr/bin/env bash
# Canlı siteye ve indirme adreslerine dışarıdan bakar.
exec > >(tee shots/log.txt) 2>&1
S=https://dpi.atomland.xyz
for i in $(seq 1 40); do curl -s "$S/" | grep -q 'class="go-list"' && break; sleep 5; done; echo "yeni sürüm: $((i * 5)) s"
for i in $(seq 1 20); do curl -s "$S/surum.json" | grep -q android && break; sleep 5; done; curl -s "$S/surum.json"
for os in windows android; do curl -sI "$S/indir/$os" | tr -d '\r' | grep -i "^HTTP\|^location"; curl -sIL "$S/indir/$os" | tr -d '\r' | grep -i "^HTTP\|^content-disp\|^content-length" | tail -3; done
curl -s "$S/sitemap.xml" | grep -o "https://dpi[^<]*" | while read -r u; do curl -s -o /dev/null -w "%{http_code} %{time_total}s sertifika:%{ssl_verify_result} $u\n" "$u"; done
for p in /robots.txt /sitemap.xml /healthz /yok /windows /assets/img/uygulama/windows-uyari.webp; do curl -s -o /dev/null -w "%{http_code} %{content_type} $p\n" "$S$p"; done
curl -s "$S/robots.txt"; curl -sA "Googlebot" -o /dev/null -w "Googlebot %{http_code}\n" "$S/"; curl -sA "bingbot" -o /dev/null -w "bingbot %{http_code}\n" "$S/"
echo | openssl s_client -connect dpi.atomland.xyz:443 -servername dpi.atomland.xyz 2>/dev/null | openssl x509 -noout -issuer -subject -dates
curl -s "$S/" | grep -o "<title>[^<]*"
true
