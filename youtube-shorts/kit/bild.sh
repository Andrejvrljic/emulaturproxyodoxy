#!/usr/bin/env bash
# bild.sh <arbeitsordner> <id...>: Standbilder jeder Szene als Uebersicht  /  FULL=1: fertiges Video
set -e; K="$(cd "$(dirname "$0")" && pwd)"; W="$1"; shift
one(){ d="$W/$1"; cp "$K/videos/$1/scene.js" "$K/videos/$1/ton.json" "$d/"; if [ -n "$FULL" ]; then "${PY:-python3}" "$K/ton.py" "$d" && node "$K/render.js" "$d" full; else NP=1 node "$K/render.js" "$d" stills && ffmpeg -v error -y -i "$d/st/%02d.jpg" -vf "scale=300:-1,tile=9x2" -frames:v 1 "$d/sheet.jpg"; fi; }
if [ -n "$FULL" ]; then for i in "$@"; do one "$i"; done; else for i in "$@"; do one "$i" & done; wait; fi
