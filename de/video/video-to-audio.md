---
title: "Video zu Audio"
description: "Extrahieren Sie MP3-, M4A- oder WAV-Tonspuren lokal aus Videos – inklusive 16-kHz-Mono-WAV für die Sprachtranskription."
url: "https://xingzuoshe.cn/de/video/video-to-audio/"
lang: "de"
category: "Videotools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Video zu Audio

> Extrahieren Sie MP3-, M4A- oder WAV-Tonspuren lokal aus Videos – inklusive 16-kHz-Mono-WAV für die Sprachtranskription.

- **Interaktives Tool**: https://xingzuoshe.cn/de/video/video-to-audio/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. Ziehen oder wählen Sie ein MP4-, MOV-, MKV-, WebM- oder HEVC-Video mit bis zu 200 MB.
2. Wählen Sie das Ausgabeformat (MP3, M4A, Stereo-WAV oder 16-kHz-Mono-WAV).
3. Klicken Sie auf „Audio extrahieren“, hören Sie die Vorschau an und laden Sie die Datei herunter.

## Downloads und Einschränkungen

Beim ersten Lauf werden etwa 32 MB FFmpeg heruntergeladen (geteilt mit HEVC zu MP4). Nur die erste Tonspur wird extrahiert; stumme Videos sind nicht exportierbar.

## Ausgabe-Audioformate im Vergleich

| Format | Codec & Details | Empfohlen für |
| --- | --- | --- |
| MP3 | libmp3lame · 192 kbps Stereo | Universelle Wiedergabe und Teilen |
| M4A | AAC · 192 kbps (faststart) | Kompakt und klar für Apple und Web |
| WAV (Standard) | PCM 16-Bit · 44,1 kHz Stereo verlustfrei | Schnittprogramme und Archivierung |
| WAV (16 kHz Mono) | PCM 16-Bit · 16 kHz Mono | Direkt bereit für Audio zu Text ohne Extra-Decoder |

## Häufige Fragen

### Warum ist die Extraktion schneller als HEVC zu MP4?

Mit -vn wird die Videokodierung übersprungen; nur die erste Tonspur wird verarbeitet.

### Wie transkribiere ich Sprache aus einem Video?

Wählen Sie 16-kHz-Mono-WAV und öffnen Sie die Datei anschließend über den Link direkt in Audio zu Text.

### Was passiert bei Videos ohne Tonspur?

Das Tool erkennt fehlendes Audio und gibt eine klare Meldung aus.

## Ähnliche Tools

- [Audio zu Text](https://xingzuoshe.cn/de/audio/audio-to-text.md): Transkribieren Sie englische oder chinesische Aufnahmen, überprüfen Sie zeitgestempelte Segmente und exportieren Sie Text oder Untertitel.
- [Audio-Konverter & -Trimmer](https://xingzuoshe.cn/de/audio/audio-converter.md): MP3, M4A, WAV, OGG oder FLAC lokal mit Wellenform, Zuschnitt und Lautstärke-Gain umwandeln.
- [HEVC zu MP4](https://xingzuoshe.cn/de/video/hevc-to-mp4.md): HEVC- (H.265) Videos direkt im Browser in kompatibles H.264-MP4 umwandeln – kostenlos und ohne Upload.
