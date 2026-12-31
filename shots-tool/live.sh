#!/usr/bin/env bash
# Aynı sayfalar art arda ve ayrı bağlantılarla istenir: takılan istek var mı?
S=https://dpi.atomland.xyz
one() { curl -4 -sS -m 12 -o /dev/null -w "%{http_code} dns:%{time_namelookup} tcp:%{time_connect} tls:%{time_appconnect} ilk:%{time_starttransfer} $1\n" "https://dpi.atomland.xyz$1" 2>&1; }
export -f one
for i in $(seq 1 25); do printf '%s\n' / /discord/ /windows/ /sitemap.xml /robots.txt /android/; done | xargs -P 3 -I{} bash -c 'one {}' > all.txt
{ echo "istek: $(grep -c . all.txt)"; cut -d' ' -f1 all.txt | sort | uniq -c; echo "en yavaşlar"; sort -t: -k5 -n -r all.txt | sort -k5 -r | head -5; echo "sorunlu"; grep -v "^200" all.txt | head
getent ahosts dpi.atomland.xyz | awk '{print $1}' | sort -u | wc -l
echo | timeout 10 openssl s_client -connect dpi.atomland.xyz:443 -servername dpi.atomland.xyz 2>/dev/null | openssl x509 -noout -issuer -subject -dates; } > shots/log.txt
