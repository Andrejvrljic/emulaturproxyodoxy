#!/usr/bin/env bash
# Baut das fertige Video: Stimme -> Untertitel-Timing -> Ton -> Bilder -> MP4
# Braucht: ffmpeg, node + playwright, python3 mit: pip install supertonic faster-whisper numpy
set -euo pipefail
cd "$(dirname "$0")"
V="${1:-M1}"
export HF_HUB_DISABLE_XET=1
rm -rf fr "align_$V.json"
python3 tts.py "$V"
python3 voice.py "$V"
python3 align.py "$V"
python3 voice.py "$V"
python3 sfx.py
node render.js full
ffmpeg -v error -y -framerate 30 -i fr/%05d.jpg -i mix.wav \
  -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:v libx264 -preset slow -crf 16 \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k \
  -shortest -movflags +faststart schwarzes-loch-short.mp4
