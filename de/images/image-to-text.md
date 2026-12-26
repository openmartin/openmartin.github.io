---
title: "Bild zu Text"
description: "Extrahieren Sie chinesischen oder englischen Text sowie Zahlen aus einem Bild, überprüfen Sie das Ergebnis und exportieren Sie TXT oder JSON."
url: "https://xingzuoshe.cn/de/images/image-to-text/"
lang: "de"
category: "Bildtools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Bild zu Text

> Extrahieren Sie chinesischen oder englischen Text sowie Zahlen aus einem Bild, überprüfen Sie das Ergebnis und exportieren Sie TXT oder JSON.

- **Interaktives Tool**: https://xingzuoshe.cn/de/images/image-to-text/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. Ziehen Sie ein Bild in das Uploadfeld und prüfen Sie seine Ausrichtung in der Vorschau.
2. Wählen Sie „Text erkennen“ und warten Sie, bis das Modell fertig ist.
3. Bearbeiten Sie den Text und laden Sie TXT herunter, oder exportieren Sie das ursprüngliche JSON der Erkennung mit Regionskoordinaten.

## Downloads und Einschränkungen

Komplexe Layouts, Handschrift und unscharfe Bilder können zu Fehlern führen. Die Formatierung von Dokumenten wird nicht beibehalten.

## Exportformate im Vergleich

| Format | Inhalt | Typischer Einsatz |
| --- | --- | --- |
| Klartext (TXT) | Ihr geprüfter und bearbeiteter Text | Text aus Screenshots, Belegen, Folien oder Notizen kopieren |
| Erkennungs-JSON | Rohtext mit Regionskoordinaten und Konfidenzwerten | Entwickleranalyse, Koordinaten-Mapping und Nachbearbeitung |

## Häufige Fragen

### Welche Sprachen funktionieren am besten, und wird Handschrift erkannt?

PP-OCRv6 small ist auf gedrucktes Chinesisch, Englisch und Zahlen optimiert. Handschrift und unscharfe Fotos können zu Fehlern führen.

### Was passiert bei sehr hochauflösenden Fotos?

Bilder über 40 Megapixel werden vor der Texterkennung proportional im Browser verkleinert, damit die Verarbeitung lokal und stabil bleibt.

### Bleibt ein mehrspaltiges Seitenlayout erhalten?

Nein. Dieses Tool liefert reinen Text ohne Dokumentformatierung. Für strukturierte Dokumente nutzen Sie „PDF zu Markdown“ oder „Bild zu Tabelle“.

## Ähnliche Tools

- [PDF zu Markdown](https://xingzuoshe.cn/de/pdf/pdf-to-markdown.md): Texte und Tabellen in einer PDF erkennen, jede Seite mit dem Markdown vergleichen und erkannte Bilder exportieren.
- [Bild zu Tabelle](https://xingzuoshe.cn/de/images/image-to-table.md): Extrahieren Sie eine bearbeitbare Tabelle aus einem Bild und exportieren Sie sie als Excel-, Markdown-, CSV- oder strukturiertes JSON-Format.
- [Text-Stapelverarbeitung](https://xingzuoshe.cn/de/office/text-utilities.md): Zeilen deduplizieren, sortieren, bereinigen, Präfix/Suffix anfügen und Schreibweisen (camel/snake/kebab) lokal umwandeln.
