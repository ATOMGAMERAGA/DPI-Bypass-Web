#!/usr/bin/env bash
S=https://dpi.atomland.xyz
( for u in / /windows/ /android/ /linux/ /discord/ /sorun-giderme/ /goodbyedpi-alternatifi/ /dpi-nedir/ /guvenli-mi/ /ping-dusurme/ /sinirsiz-paylasim/ /robots.txt /sitemap.xml; do curl -4 -sS -m 10 -o /dev/null -w "%{http_code} %{time_total}s $u\n" "$S$u" 2>&1; sleep 2; done ) > a.txt &
npm i --no-save --silent playwright-core > /dev/null 2>&1; cp shots-tool/visit.mjs visit.mjs; timeout 100 node visit.mjs > b.txt 2>&1
wait; cat a.txt b.txt > shots/log.txt; rm -rf a.txt b.txt visit.mjs node_modules; exit 0
