---
title: "Bildhintergrund entfernen"
description: "Isolieren Sie ein Motiv mit BiRefNet Lite 512 und speichern Sie ein transparentes PNG in den ursprünglichen Abmessungen."
url: "https://xingzuoshe.cn/de/images/background-remover/"
lang: "de"
category: "Bildtools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Bildhintergrund entfernen

> Isolieren Sie ein Motiv mit BiRefNet Lite 512 und speichern Sie ein transparentes PNG in den ursprünglichen Abmessungen.

- **Interaktives Tool**: https://xingzuoshe.cn/de/images/background-remover/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. Wählen Sie ein JPG-, PNG- oder WebP-Bild aus.
2. Wählen Sie „Hintergrund entfernen“. Das Tool verwendet WebGPU und float16, wo unterstützt; andernfalls fällt es auf die CPU zurück.
3. Vergleichen Sie die Motivränder mit denen des Originals und laden Sie anschließend das transparente PNG herunter.

## Downloads und Einschränkungen

Float16-Gewichte umfassen etwa 98,5 MB, Float32-Gewichte etwa 191,9 MB. Beim ersten Mal ist eine Verbindung zu ModelScope erforderlich. Das Modell mit 512er Auflösung kann feine Haare und durchscheinende Ränder übersehen.

## Lokale Ausführungsmodi im Vergleich

| Backend | Modellgröße | Kompatibilität & Geschwindigkeit |
| --- | --- | --- |
| WebGPU + Float16 (automatisch) | Etwa 98,5 MB | Moderne Browser mit WebGPU und float16; schneller und kleinerer Download |
| CPU + Float32 (Fallback) | Etwa 191,9 MB | Läuft auch ohne WebGPU; langsamer bei großen Bildern |

## Häufige Fragen

### Wird die Auflösung meines Bildes beim Entfernen des Hintergrunds reduziert?

Nein. Obwohl BiRefNet Lite die Maske mit 512er Auflösung berechnet, behält das heruntergeladene transparente PNG die exakten Originalabmessungen.

### Warum benötigen feine Haare oder Glasränder manchmal Nachbearbeitung?

Die 512er Auflösung eignet sich hervorragend für Produktfotos und klare Motive, kann bei sehr feinen Haaren oder halbtransparenten Kanten jedoch kleine Reste hinterlassen.

### Werden meine Fotos auf einen Server hochgeladen?

Nein. Beim ersten Start werden nur die Modellgewichte von ModelScope geladen; Freistellen und PNG-Export laufen vollständig lokal (JPG, PNG, WebP bis 50 MB).

## Ähnliche Tools

- [Bild zuschneiden](https://xingzuoshe.cn/de/images/image-crop-merge.md): Schneide Bilder lokal frei, nach festen Seitenverhältnissen oder Passfoto-Maßen zu – inklusive Drehen und Spiegeln.
- [Bildfilter & Anpassungen](https://xingzuoshe.cn/de/images/image-filters.md): Helligkeit, Kontrast, Sättigung, Farbton, Sepia, Graustufen, Negativ, Unschärfe und abgerundete Ecken lokal anpassen.
- [Bilder stapelweise komprimieren](https://xingzuoshe.cn/de/images/image-compressor.md): Mehrere JPG-, PNG-, WebP- oder HEIC-Bilder lokal nach Qualität, Kantenlänge oder Zielgröße (KB) verkleinern und als ZIP speichern.
