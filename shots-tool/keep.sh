#!/usr/bin/env bash
# Görüntüleri bu dala, taken/<ad>/ altına koyar. Üç iş aynı anda gönderebilir.
set -e
name=$1
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
mkdir -p "taken/$name" && cp -r shots/* "taken/$name/"
git add -f "taken/$name" && git commit -qm "Pictures from $name [skip ci]"
for i in 1 2 3 4 5 6 7 8 9 10 11 12; do git pull -q --rebase && git push -q && exit 0; sleep $((RANDOM % 6 + 2)); done
exit 1
