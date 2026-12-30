# Baukasten für die Wissens-Shorts

Ein gemeinsamer Baukasten, pro Video ein eigener Ordner unter `videos/<TTMM>/` mit `scene.js` (Bilder) und `ton.json` (Geräusche). Texte, Titel, Beschreibungen und Quellen stehen in `texte.py`.

```bash
python stimme.py <arbeitsordner> 0101 0201   # Stimme + Untertitel-Zeiten (supertonic, faster-whisper, num2words, HF_HUB_DISABLE_XET=1)
./bild.sh <arbeitsordner> 0101               # Standbilder: <arbeitsordner>/0101/sheet.jpg ansehen
FULL=1 PY=python ./bild.sh <arbeitsordner> 0101   # fertiges Video: <arbeitsordner>/0101/final.mp4
python liste.py                              # UPLOAD-LISTE.md neu schreiben
```

- `lib.js`: Astronaut `man()`, Untertitel, Zähler `hud()`, Requisiten (T-Rex, Auto, Haus, Sonde ...), Loop-Übergang, Vorschau auf das nächste Video (`cfg.next`).
- `shader.glsl`: Hintergründe (0 Sterne, 1 Himmel, 2 Unterwasser, 3 Tunnel, 4 Wolkensturz, 5 Glut) und Planeten (0 Erde, 1 Jupiter, 2 Venus, 3 Mond, 4 Sonne, 5 roter Riese, 6 Eiserde, 7 Neutronenstern).
- `ton.py`: Musikbett und Geräusche, alles selbst erzeugt. Der Hintergrund wird automatisch leiser, wenn die Stimme nicht mindestens 7 dB darüber liegt.
- Erdkarte `land.json`: Natural Earth (gemeinfrei) aus world-atlas.
