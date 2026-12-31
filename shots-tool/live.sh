#!/usr/bin/env bash
# Canlı siteye ve indirme adreslerine dışarıdan bakar. Her istek en çok 10 saniye bekler.
exec > shots/log.txt 2>&1
S=https://dpi.atomland.xyz
get() { curl -4 -sS -m 10 "$@"; }
( get "$S/" | grep -c 'class="go-list"'; get "$S/surum.json" ) > a.txt 2>&1 &
( for os in windows android; do get -I "$S/indir/$os" | tr -d '\r' | grep -i "^HTTP\|^location"; get -IL "$S/indir/$os" | tr -d '\r' | grep -i "^HTTP\|^content-disp\|^content-length" | tail -3; done ) > b.txt 2>&1 &
( for u in / /windows/ /android/ /linux/ /discord/ /sorun-giderme/ /goodbyedpi-alternatifi/ /dpi-nedir/ /guvenli-mi/ /ping-dusurme/ /sinirsiz-paylasim/ /robots.txt /sitemap.xml /healthz /yok /windows /assets/img/uygulama/windows-uyari.webp; do get -o /dev/null -w "%{http_code} %{content_type} %{time_total}s sertifika:%{ssl_verify_result} $u\n" "$S$u"; done ) > c.txt 2>&1 &
( get "$S/robots.txt"; get "$S/sitemap.xml" | grep -c "<loc>"; get -A "Googlebot" -o /dev/null -w "Googlebot %{http_code}\n" "$S/"; get -A "bingbot" -o /dev/null -w "bingbot %{http_code}\n" "$S/"
  echo | timeout 10 openssl s_client -connect dpi.atomland.xyz:443 -servername dpi.atomland.xyz 2>/dev/null | openssl x509 -noout -issuer -subject -dates ) > d.txt 2>&1 &
wait; cat a.txt b.txt c.txt d.txt; rm -f ?.txt
