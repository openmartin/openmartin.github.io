---
title: "EXIF-Metadaten extrahieren"
description: "Extrahiere vollständige Foto-EXIF-Daten, Kamera- & Objektivwerte, GPS-Koordinaten (Dezimal & DMS) sowie IPTC/XMP/ICC lokal mit Suche und JSON/CSV-Export."
url: "https://xingzuoshe.cn/de/images/exif-viewer/"
lang: "de"
category: "Bildtools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# EXIF-Metadaten extrahieren

> Extrahiere vollständige Foto-EXIF-Daten, Kamera- & Objektivwerte, GPS-Koordinaten (Dezimal & DMS) sowie IPTC/XMP/ICC lokal mit Suche und JSON/CSV-Export.

- **Interaktives Tool**: https://xingzuoshe.cn/de/images/exif-viewer/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. Ziehe bis zu 30 Fotos hinein, wähle sie aus oder füge sie per Strg+V ein – oder teste direkt mit dem Beispielfoto.
2. Prüfe Kamera-, Belichtungs- und GPS-Daten inkl. Kartenlinks und filtere oder durchsuche alle Metadaten-Felder.
3. Kopiere einzelne Werte oder die Foto-Zusammenfassung oder exportiere alles als JSON bzw. CSV (auch im Batch).

## Downloads und Einschränkungen

Unterstützt JPG, HEIC/HEIF, TIFF, PNG, WebP und AVIF bis 50 MB pro Bild. Lädt exifr bei Bedarf von jsDelivr; keine Datei-Uploads.

## Metadaten-Unterstützung je Bildformat

| Format | Extrahierbare Blöcke | Hinweis |
| --- | --- | --- |
| JPEG / JPG | EXIF, GPS, IPTC, XMP, ICC, Vorschaubild | Umfangreichste Kamera- und Smartphone-Daten |
| HEIC / HEIF | EXIF, GPS, XMP, ICC | Typisches iPhone-Format, direkt lokal auslesbar |
| TIFF / PNG / WebP / AVIF | EXIF, IHDR, XMP, ICC | Screenshots und Messenger entfernen EXIF häufig |

## Häufige Fragen

### Warum zeigt mein Foto keine Kamera- oder GPS-Daten?

Messenger, soziale Netzwerke und Screenshots entfernen EXIF- und GPS-Felder meist automatisch. Verwende die unveränderte Originaldatei.

### Werden meine Fotos oder GPS-Daten hochgeladen?

Nein. Das Auslesen erfolgt vollständig lokal im Arbeitsspeicher deines Browsers mit exifr.

### Was ist der Unterschied zum EXIF-Löscher?

Dieses Tool dient zum vollständigen Auslesen, Suchen und Exportieren als JSON/CSV; der EXIF-Löscher entfernt sensible Metadaten verlustfrei vor dem Teilen.

## Ähnliche Tools

- [EXIF-Metadaten prüfen & löschen](https://xingzuoshe.cn/de/images/image-exif-cleaner.md): Kamera-, Zeit- und GPS-Daten von Fotos prüfen und EXIF-Informationen lokal entfernen – verlustfrei für JPEG.
- [Bildformatkonverter](https://xingzuoshe.cn/de/images/image-format-converter.md): Konvertieren Sie Fotos und Grafiken in JPG, PNG oder WebP, passen Sie die Qualität an und sehen Sie sich das Ergebnis in der Vorschau an.
- [Bilder stapelweise komprimieren](https://xingzuoshe.cn/de/images/image-compressor.md): Mehrere JPG-, PNG-, WebP- oder HEIC-Bilder lokal nach Qualität, Kantenlänge oder Zielgröße (KB) verkleinern und als ZIP speichern.
