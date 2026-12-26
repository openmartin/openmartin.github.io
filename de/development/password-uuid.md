---
title: "Passwort-Generator"
description: "Kryptografische Passwörter per Web Crypto mit Längenregler, Zeichensatzwahl, Filter für verwechselbare Zeichen und Entropie-Anzeige."
url: "https://xingzuoshe.cn/de/development/password-uuid/"
lang: "de"
category: "Entwicklertools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Passwort-Generator

> Kryptografische Passwörter per Web Crypto mit Längenregler, Zeichensatzwahl, Filter für verwechselbare Zeichen und Entropie-Anzeige.

- **Interaktives Tool**: https://xingzuoshe.cn/de/development/password-uuid/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. Länge (8–64) und Zeichensätze wählen.
2. Entropie in Bits und Stärke prüfen.
3. Einzeln oder alle auf einmal kopieren.

## Downloads und Einschränkungen

Ohne externe Downloads; crypto.getRandomValues ohne Speicherung.

## Typen

| Typ | Merkmal | Einsatz |
| --- | --- | --- |
| Passwort | Entropie-Anzeige | Konten |
| UUID v4 | Zufällig | Standard-IDs |
| UUID v7 | Zeitlich sortiert | Datenbanken |
| NanoID | Kurz URL-sicher | Links |

## Häufige Fragen

### Warum 0O1lI ausschließen?

Vermeidet Ablesefehler.

### v7 vs. v4?

v7 enthält Zeitstempel-Präfix für Indizes.

### Speicherung?

Keine.

## Ähnliche Tools

- [UUID- & NanoID-Generator](https://xingzuoshe.cn/de/development/uuid-generator.md): Erzeugt UUID v4, zeitgeordnete RFC-9562 UUID v7 und NanoID per Web Crypto mit Großschrift, ohne Bindestriche und TXT-Export.
- [SHA-Hash & Prüfsummen-Rechner](https://xingzuoshe.cn/de/development/hash-generator.md): Berechnet SHA-256, SHA-512, SHA-384 und SHA-1 gleichzeitig für Text oder lokale Dateien mit Sollwert-Vergleich.
- [Zufallsrad & Gruppengenerator](https://xingzuoshe.cn/de/office/random-picker.md): Faires Glücksrad und zufällige Teambildung mit crypto.getRandomValues.
