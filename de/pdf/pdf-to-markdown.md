---
title: "PDF zu Markdown"
description: "Texte und Tabellen in einer PDF erkennen, jede Seite mit dem Markdown vergleichen und erkannte Bilder exportieren."
url: "https://xingzuoshe.cn/de/pdf/pdf-to-markdown/"
lang: "de"
category: "PDF-Tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# PDF zu Markdown

> Texte und Tabellen in einer PDF erkennen, jede Seite mit dem Markdown vergleichen und erkannte Bilder exportieren.

- **Interaktives Tool**: https://xingzuoshe.cn/de/pdf/pdf-to-markdown/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. Wählen Sie eine PDF mit bis zu 100 MB und 50 Seiten aus und sehen Sie sich die Originaldatei an.
2. Starten Sie die Konvertierung. Durchsuchen Sie die Seiten, sobald sie fertig sind, oder wechseln Sie auf dem Handy zwischen PDF und Markdown.
3. Überprüfen Sie die Ausgabe, kopieren Sie eine Seite oder das gesamte Dokument oder laden Sie das Markdown samt seinen Bildern als ZIP-Datei herunter.

## Downloads und Einschränkungen

Gleichungen werden übersprungen. Markdown-Tabellen können zusammengeführte Zellen nicht beibehalten. Überprüfen Sie Spalten, komplexe Layouts und Scans mit niedriger Auflösung. Entschlüsseln Sie geschützte PDFs vor der Verwendung.

## Exportoptionen und Modellkomponenten

| Option / Komponente | Ausgabe oder Größe | Empfohlener Einsatz |
| --- | --- | --- |
| Seite / Volltext kopieren | Reines Markdown direkt in die Zwischenablage | Schnelles Einfügen in Notizen, Editoren oder KI-Prompts |
| Markdown (.md) herunterladen | Einzelne Markdown-Datei mit Überschriften, Text und Tabellen | Speichern in Obsidian, Notion oder Git-Repositories |
| Markdown + Bilder (ZIP) | Markdown mit PNG-Bildern über relative Pfade | Vollständige Offline-Archivierung bebilderter PDFs |
| Layout- & OCR-Modelle | Docling Heron INT8 (~68,5 MB) + PP-OCRv6 (~31,2 MB) | Standardseiten; TableFormer (~381,5 MB) lädt nur bei erkannten Tabellen |

## Häufige Fragen

### Funktioniert die Umwandlung auch bei gescannten Bild-PDFs?

Ja. Jede Seite durchläuft Layout-Analyse und OCR, sodass sowohl digitale als auch gescannte PDFs in Markdown umgewandelt werden. Prüfen Sie unscharfe Scans und mehrspaltige Seiten direkt neben der Originalvorschau.

### Warum fehlen mathematische Formeln oder zusammengeführte Zellen?

Formeln werden übersprungen und Standard-Markdown-Tabellen unterstützen keine verbundenen Zellen. Für komplexe Tabellen empfiehlt sich „Bild zu Tabelle“ mit Excel-Export.

### Warum werden Bilder nach dem Entpacken der ZIP-Datei nicht angezeigt?

Die Markdown-Datei verweist über relative Pfade auf die PNG-Bilder. Entpacken Sie das gesamte ZIP-Archiv mit intakter Ordnerstruktur.

### Können passwortgeschützte PDFs konvertiert werden?

Nein. Entfernen Sie den Passwortschutz zuerst mit einem PDF-Viewer, bevor Sie die Datei laden.

## Ähnliche Tools

- [PDF-Text extrahieren](https://xingzuoshe.cn/de/pdf/pdf-extract-text.md): Auswählbaren Text aus digitalen PDFs sofort ohne KI-Modell extrahieren, zählen und als TXT laden.
- [PDF zu Bildern](https://xingzuoshe.cn/de/pdf/pdf-to-images.md): Rendern Sie PDF-Seiten im Browser als PNG-, JPG- oder WebP-Bilder, wählen Sie Seitenbereiche und laden Sie sie einzeln oder als ZIP herunter.
- [Bild zu Tabelle](https://xingzuoshe.cn/de/images/image-to-table.md): Extrahieren Sie eine bearbeitbare Tabelle aus einem Bild und exportieren Sie sie als Excel-, Markdown-, CSV- oder strukturiertes JSON-Format.
