# Anleitung für den täglichen Short

Ziel: jeden Tag ein eigenständiger, sauberer Wissens-Short auf Deutsch (25 bis 32 Sekunden, 1080x1920, 30 fps).
Das Video für den Folgetag wird am Vortag gebaut, damit genug Zeit zum Hochladen bleibt.

## Themenplan (Datum = Veröffentlichung um 14 Uhr)

| Datum | Thema |
|---|---|
| 31.12. | Plötzlich ist der Mond weg |
| 01.01. | Du fällst durch ein Loch quer durch die Erde |
| 02.01. | Die Erde hört auf, sich zu drehen |
| 03.01. | Wie groß das Universum ist (Zoom vom Sandkorn nach außen) |
| 04.01. | Was in deinem Körper in 60 Sekunden passiert |
| 05.01. | Ein Tag auf der Venus |
| 06.01. | Der Megalodon neben heutigen Tieren |
| 07.01. | Was ein Blitz mit der Luft macht |
| 08.01. | Der Tag, an dem der Asteroid die Dinosaurier traf |
| 09.01. | Warum du nachts plötzlich zuckst |
| 10.01. | Die Sonne geht aus |
| 11.01. | Der tiefste Ort, an dem je ein Mensch gebohrt hat |
| 12.01. | Wie ein Tintenfisch denkt |
| 13.01. | Auf dem Jupiter gibt es keinen Boden |
| 14.01. | Was in einem Vulkan passiert, bevor er ausbricht |
| 15.01. | Das Tier, das fast alles überlebt (Bärtierchen) |
| 16.01. | Wie schnell du gerade durchs All fliegst |
| 17.01. | Was unter dem Eis der Antarktis liegt |
| 18.01. | Ein Neutronenstern auf einem Teelöffel |
| 19.01. | Wie Bäume miteinander verbunden sind (Streit in der Forschung nennen) |
| 20.01. | Das Letzte, was im Universum passiert |

## Ablauf

1. **Fakten prüfen.** Jede Zahl mit mindestens einer guten Quelle (Forschung, NASA, NOAA, Uni). Unsicheres als unsicher sagen oder weglassen. Nichts erfinden.
2. **Skript** in `script.json`. Der erste Satz startet mitten im Geschehen. Eine durchgehende Geschichte, der letzte Satz führt in den ersten zurück (Loop). `say` und `show` brauchen gleich viele Wörter; `_` in `say` wird zum Leerzeichen.
3. **Stimme:** `tts.py M1`, `voice.py M1`, `align.py M1`, wieder `voice.py M1`. Die Erkennung zeigt schlecht verständliche Wörter, die dann umformulieren.
4. **Animation** in `scene.js` und `shader.glsl`. Am besten `schwarzes-loch/` kopieren und die Szenen neu bauen.
5. **Ton** in `sfx.py`, alles selbst erzeugt. Die Stimme soll mindestens 6 dB über dem Hintergrund liegen.
6. **Prüfen:** `node render.js stills 0 3 6 ...` und die Bilder wirklich ansehen, erst dann `node render.js full`. Teilbereiche: `node render.js full 120 240`. `build.sh` zeigt den Export mit ffmpeg.
7. **Text** in `titel-und-beschreibung.txt`: Titel, Beschreibung, Quellen, 3 Hashtags und immer der Satz „Die Stimme ist KI-generiert, die Animation wurde mit KI erstellt.“ (die Lizenz der Stimme verlangt das).

## Regeln

- Jedes Video bekommt eigene Bilder und eine eigene Geschichte. Keine Schablone mit ausgetauschtem Text: YouTube bezahlt keine massenhaft gleichen Videos.
- Der gelbe Astronaut (`astro()` in `schwarzes-loch/scene.js`) ist das Wiedererkennungszeichen, wo er passt.
- Untertitel bei y = 1400, wichtige Inhalte zwischen y = 220 und 1450, rechts unten frei lassen (YouTube-Knöpfe).
- Keine fremden Bilder, Musik oder Marken. Keine echten Personen.
- Keine MP4-Dateien ins Projekt legen, es ist öffentlich.

## Technik

- Einrichtung: `python3 -m venv venv`, dann `venv/bin/pip install supertonic faster-whisper numpy`. `HF_HUB_DISABLE_XET=1` setzen, sonst scheitert der Download der Stimme.
- `align.py` nutzt das Modell `small`. Bei „Rate limited“ einfach warten.
- Rendern dauert einige Minuten, deshalb im Hintergrund starten.
- Häufige Fehler: `exp()` mit großen Zahlen oder `pow()` mit negativen Zahlen im Shader gibt schwarze Flächen; `%` mit negativen Zahlen gibt NaN; Verläufe vor dem Text zeichnen, nicht danach.
