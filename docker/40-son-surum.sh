#!/bin/sh
# /indir/windows ve /indir/android adreslerini en yeni sürümün dosyasına bağlar.
#
# Kapsayıcı açılınca arka planda çalışır, GitHub'a on dakikada bir sorar. Yanıt gelmezse
# adresler olduğu gibi kalır: ilk açılışta GitHub sürüm sayfası, sonrasında bilinen son dosya.
# Ziyaretçinin tarayıcısı GitHub API'sine sormak zorunda kalmaz; mobil hatlarda binlerce kişi
# aynı IP adresini paylaştığı için o sınır (saatte 60 istek) kolay dolar.

rules=/etc/nginx/son-surum
json=$rules/surum.json

latest() { # depo adı, dosya adı kalıbı
  wget -qO- -T 20 -U 'dpi.atomland.xyz' "https://api.github.com/repos/ATOMGAMERAGA/$1/releases/latest" 2>/dev/null |
    tr ',' '\n' |
    sed -n "s#.*\"browser_download_url\": *\"\(https://github\.com/ATOMGAMERAGA/$1/releases/download/[A-Za-z0-9._-]*/$2\)\".*#\1#p" |
    head -n 1
}

entry() { # platform, dosya adresi
  version=${2%/*}; version=${version##*/}
  printf '"%s":{"url":"%s","version":"%s"}' "$1" "$2" "${version#v}"
}

refresh() {
  new_windows=$(latest DPI-Bypass-Windows 'DpiBypass-Setup-[0-9.]*\.exe')
  new_android=$(latest DPI-Bypass-Android 'DPIBypass-[0-9.]*\.apk')
  new_windows=${new_windows:-$windows}; new_android=${new_android:-$android}
  [ "$new_windows$new_android" = "$windows$android" ] && return
  windows=$new_windows; android=$new_android

  list=
  for one in windows android; do
    eval "url=\$$one"
    [ -n "$url" ] || continue
    printf 'return 302 "%s";\n' "$url" > "$rules/$one.conf"
    list="$list${list:+,}$(entry "$one" "$url")"
  done
  printf '{%s}\n' "$list" > "$json.yeni" && mv "$json.yeni" "$json"
  nginx -t -q && nginx -s reload && echo "Son sürüm: $windows $android"
}

watch() {
  until [ -s /run/nginx.pid ]; do sleep 1; done
  windows=; android=
  while true; do
    refresh
    # İlk yanıt gelene kadar daha sık denenir.
    if [ -n "$windows" ] && [ -n "$android" ]; then sleep 600; else sleep 60; fi
  done
}

watch &
