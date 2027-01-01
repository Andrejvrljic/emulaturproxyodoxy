# Anleitung für den täglichen Short

Ziel: jeden Tag ein eigenständiger, sauberer Wissens-Short auf Deutsch (25 bis 32 Sekunden, 1080x1920, 30 fps).
Das Video für den Folgetag wird am Vortag gebaut und bei Buffer auf 14 Uhr eingeplant.

## Was gut läuft

Die Zuschauer des Kanals sind eher jung. Am besten liefen bisher Weltraum, Gefahr und Duelle. Deshalb:

- **Der Zuschauer ist mittendrin.** „Du fällst …“, „Du stehst …“, nicht „Wusstest du, dass …“.
- **Die erste Sekunde entscheidet.** Sofort das stärkste Bild und ein Satz mit höchstens 8 Wörtern. Kein Vorspann, keine Begrüßung.
- **Es steigert sich.** Alle 3 bis 4 Sekunden ein neues Bild, das Krasseste kommt zum Schluss. Eine Uhr, ein Tiefenmesser oder ein Zähler hält die Spannung.
- **Eine Frage bleibt offen** bis kurz vor Ende, danach geht es nahtlos in den Anfang über.
- **Titel:** höchstens 60 Zeichen, eine Situation und eine offene Frage, ein Emoji. Er darf nur versprechen, was das Video zeigt.
- **Keine Videos über Technik und Sonden.** „Dieses Ding ist weiter weg als alles andere“ (Voyager, 01.01.2027) hatte nach einer Stunde nur 3 Aufrufe. Lieber Tiere, der eigene Körper und „Du fällst …“.
- **Am besten: „Was passiert, wenn …?“** Beobachtung vom 01.01.2027: Videos, die mit einer solchen Frage oder Situation anfangen, liefen besser als „Das hier ist …“. „Du springst in ein Loch durch die ganze Erde“ hatte nach gut 20 Minuten 229 Aufrufe. Neue Videos bevorzugt so beginnen, auch im Titel.
- **Kein Thema doppelt**, auch nicht mit anderem Text: vorher die Titel auf dem Kanal ansehen.
- **Nicht eklig, nicht zum Nachmachen.** Kein Blut, keine gefährlichen Mutproben.

## Themenplan (Datum = Veröffentlichung um 14 Uhr)

**Alle Themen bis 20.01. sind gebaut.** Quellcode in `kit/videos/`, Texte in `kit/UPLOAD-LISTE.md`. Seit 30.12.2026 sind alle direkt in YouTube Studio auf 14:00 Uhr eingeplant (31.12. bis 20.01.). Nicht noch einmal bauen oder hochladen.

| Datum | Thema |
|---|---|
| 31.12. | Plötzlich ist der Mond weg |
| 01.01. | Du fällst durch ein Loch quer durch die Erde |
| 02.01. | Die Erde bleibt plötzlich stehen |
| 03.01. | Ein Megalodon schwimmt neben dir |
| 04.01. | Du fällst in den Jupiter |
| 05.01. | Du siehst den Asteroiden der Dinosaurier kommen |
| 06.01. | Du stehst auf der Venus. Wie lange hältst du durch? |
| 07.01. | Was ist schneller? Sportwagen, Kampfjet, Rakete, Licht |
| 08.01. | Die Sonne geht aus |
| 09.01. | Kannst du einem T-Rex davonlaufen? |
| 10.01. | Du schwebst ohne Anzug im All |
| 11.01. | Ein Teelöffel Neutronenstern fällt auf die Erde |
| 12.01. | Die höchste Welle, die je gemessen wurde |
| 13.01. | Du fällst in das tiefste Bohrloch der Welt |
| 14.01. | Ein Supervulkan bricht aus |
| 15.01. | Das Tier, das fast alles überlebt (Bärtierchen) |
| 16.01. | Alle Menschen springen gleichzeitig |
| 17.01. | Du steckst im Treibsand. Filme zeigen es falsch |
| 18.01. | Die Erde neben dem größten bekannten Stern |
| 19.01. | Ein Blitz schlägt direkt neben dir ein |
| 20.01. | Das Letzte, was im Universum passiert |

Läuft eine Art von Video deutlich besser als die anderen, darf ein späteres Thema durch ein ähnliches ersetzt werden. Kein Thema doppelt.

## Ablauf

1. **Fakten prüfen.** Jede Zahl mit mindestens einer guten Quelle (Forschung, NASA, NOAA, Uni). Unsicheres als unsicher sagen oder weglassen. Nichts erfinden.
2. **Skript** in `script.json`. Der erste Satz startet mitten im Geschehen. Eine durchgehende Geschichte, der letzte Satz führt in den ersten zurück (Loop). `say` und `show` brauchen gleich viele Wörter; `_` in `say` wird zum Leerzeichen.
3. **Stimme:** `tts.py M1`, `voice.py M1`, `align.py M1`, wieder `voice.py M1`. Die Erkennung zeigt schlecht verständliche Wörter, die dann umformulieren.
4. **Animation** in `scene.js` und `shader.glsl`. Am besten `schwarzes-loch/` kopieren und die Szenen neu bauen.
5. **Ton** in `sfx.py`, alles selbst erzeugt. Die Stimme soll mindestens 6 dB über dem Hintergrund liegen.
6. **Prüfen:** `node render.js stills 0 3 6 ...` und die Bilder wirklich ansehen, erst dann `node render.js full`. Teilbereiche: `node render.js full 120 240`. `build.sh` zeigt den Export mit ffmpeg.
7. **Text** in `titel-und-beschreibung.txt`: Titel, Beschreibung, Quellen, 3 Hashtags und immer der Satz „Die Stimme ist KI-generiert, die Animation wurde mit KI erstellt.“ (die Lizenz der Stimme verlangt das).
8. **Einplanen bei Buffer:** erst mit `list_posts` prüfen, dass für den Tag noch nichts geplant ist. Dann `upload_asset` mit genauer Dateigröße, die Datei mit einem `curl -X PUT` hochladen und `create_post` für 14:00 Uhr deutscher Zeit: `automatic`, `customScheduled`, Typ `short`, Kategorie `27`, `public`, `madeForKids: false`, `isAiGenerated: true`. Danach mit `get_post` prüfen, ob Uhrzeit und Titel stimmen.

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

## Zweite Reihe (9 Uhr und 18 Uhr)

Texte stehen in `kit/texte2.py`, Kennung `TTMMa` = 09:00, `TTMMb` = 18:00. Zusätzliche Figuren und Bilder: `kit/props.js`. Liste zum Hochladen: `kit/UPLOAD-LISTE-2.md` und `kit/upload2.json` (erzeugt mit `python3 liste.py`). Stand 31.12.2026: alle eingeplant, nicht noch einmal hochladen.

## Dritte Reihe (12 Uhr)

Texte in `kit/texte3.py`, Kennung `TTMMm` = 12:00 (01.01.–20.01.2027). Liste zum Hochladen: `kit/UPLOAD-LISTE-3.md` und `kit/upload3.json` (ebenfalls aus `python3 liste.py`). Jedes Video gibt es in zwei Fassungen: YouTube (500 Abonnenten) und TikTok (100 Follower).

## Vierte Reihe („Was passiert, wenn …“)

Texte in `kit/texte3.py` (`wenn`), Kennung `TTMMw`, Liste `kit/UPLOAD-LISTE-4.md` und `kit/upload4.json`. Sechs Videos, gedacht für 12 Uhr anstelle der Videos mit gleichem Datum aus der dritten Reihe. Die ersetzten Videos können nach dem 20.01. laufen.

## Aussprache

Die Stimme spricht „st/sp“ in zusammengesetzten Wörtern manchmal als „s-t“ und manche Vokale zu kurz („Delfin“). `kit/aussprache.py` enthält die Schreibweisen dagegen und die Messung, `kit/besser.py <alt> <neu> ids…` prüft jeden Satz und spricht nur schlechte Sätze neu.

## Bitte in der Mitte und TikTok-Fassung

Nach etwa einem Viertel fragt jedes Video kurz und passend zum Thema nach einem Abo (YouTube) oder Follow (TikTok). Am Ende steht bei YouTube das Ziel 500 Abonnenten, bei TikTok 100 Follower.

1. `python mitte.py sprich yt|tt <tonordner> [ids]` spricht die Saetze aus der Liste `M` und nimmt den deutlichsten Versuch.
2. `python mitte.py bau yt|tt <tonordner> <neuer ordner> <z.wav> <alte ordner mit Komma> [ids]` baut sie als Abschnitt `m` ein. Bei `tt` kommt auch der neue Schlusssatz aus `z.wav` (mit `z.wav.json`) hinein.
3. `FULL=1 ./bild.sh <neuer ordner> <ids>` rechnet das Video. `bitte()` und `outro()` in `lib.js` zeichnen die Knoepfe; `tt` in `timeline.json` schaltet auf TikTok um.

## Langes Video (quer, 1920×1080)

Liegt in `kit/lang1/` ("Was passiert, wenn du auf jeden Planeten fällst?"), ein Kapitel = ein Arbeitsordner L00 bis L10.

1. Text: `lang1/text.py`. Stimme: `LANGTEXT=lang1 python stimme.py <l1> L00 …`, danach `LANGTEXT=lang1 python besser.py <l1> <l2> L00 …`.
2. Bilder: `lang1/L00.js` bis `L10.js`, Helfer in `lang1/quer.js`. Probe: `lang1/lang.sh <l2>,<l1> <ordner> L03`. Fertig: `FULL=1 CRF=20 lang1/lang.sh …`.
3. Ton je Kapitel: `lang1/ton_lang.py`. Zusammensetzen: `python lang1/fertig.py <ordner> <ausgabe.mp4>` (gibt auch die Kapitelzeiten aus).
4. Titel, Beschreibung und Einstellungen: `lang1/UPLOAD.md`, Vorschaubild `lang1/vorschau1.jpg` (gezeichnet von `TH.js`).
