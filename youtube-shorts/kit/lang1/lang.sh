#!/usr/bin/env bash
# lang.sh <stimmen-ordner,..> <ziel> <id...>: Standbilder eines Kapitels / FULL=1: Ton + Film (ohne Zusammenbau)
set -e; L="$(cd "$(dirname "$0")" && pwd)"; K="$L/.."; W="$2"; Q="$1"; shift 2
one(){ d="$W/$1"; mkdir -p "$d"; for q in ${Q//,/ }; do if [ -f "$q/$1/timeline.json" ]; then cp "$q/$1/timeline.json" "$q/$1/voice.wav" "$d/"; break; fi; done
cp "$L/index.html" "$L/quer.js" "$d/"; cp "$L/$1.js" "$d/scene.js"; "${PY:-python3}" "$L/ton_lang.py" "$1" "$d"
if [ -n "$FULL" ]; then "${PY:-python3}" "$K/ton.py" "$d" && node "$K/render.js" "$d" full; else NP=1 node "$K/render.js" "$d" stills $T && ffmpeg -v error -y -pattern_type glob -i "$d/st/*.jpg" -vf "scale=480:-1,tile=4x${ZEILEN:-5}" -frames:v 1 "$d/sheet.jpg"; fi; }
for i in "$@"; do one "$i"; done
