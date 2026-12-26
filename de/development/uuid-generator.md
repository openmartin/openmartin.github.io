---
title: "UUID- & NanoID-Generator"
description: "Erzeugt UUID v4, zeitgeordnete RFC-9562 UUID v7 und NanoID per Web Crypto mit Großschrift, ohne Bindestriche und TXT-Export."
url: "https://xingzuoshe.cn/de/development/uuid-generator/"
lang: "de"
category: "Entwicklertools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# UUID- & NanoID-Generator

> Erzeugt UUID v4, zeitgeordnete RFC-9562 UUID v7 und NanoID per Web Crypto mit Großschrift, ohne Bindestriche und TXT-Export.

- **Interaktives Tool**: https://xingzuoshe.cn/de/development/uuid-generator/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. UUID v4, UUID v7 oder NanoID wählen.
2. Anzahl (1–50) und Formatoptionen einstellen.
3. Kopieren oder als .txt speichern.

## Downloads und Einschränkungen

Ohne externe Downloads; lokal per crypto.getRandomValues.

## UUID v4 vs. UUID v7 vs. NanoID

| Format | Merkmal | Einsatz |
| --- | --- | --- |
| UUID v4 | 122 Zufallsbits | Allgemeine verteilte IDs |
| UUID v7 (RFC 9562) | Zeitstempel + Zufall | Datenbank-Primärschlüssel |
| NanoID | 21 Zeichen URL-sicher | Kurzlinks & Frontend-Keys |

## Häufige Fragen

### Warum UUID v7 statt v4?

Zeitlich sortierbar und dadurch deutlich indexfreundlicher in Datenbanken.

### Sind die IDs kryptografisch zufällig?

Ja, erzeugt per crypto.getRandomValues.

### Ohne Bindestriche oder als TXT?

Beides direkt per Klick verfügbar.

## Ähnliche Tools

- [Passwort-Generator](https://xingzuoshe.cn/de/development/password-uuid.md): Kryptografische Passwörter per Web Crypto mit Längenregler, Zeichensatzwahl, Filter für verwechselbare Zeichen und Entropie-Anzeige.
- [Base64-Encoder & Data-URI](https://xingzuoshe.cn/de/development/encode-hash.md): UTF-8 Base64 und URL-Safe lokal im Browser kodieren/dekodieren sowie Dateien per Drag-and-drop in Data-URIs umwandeln.
- [SHA-Hash & Prüfsummen-Rechner](https://xingzuoshe.cn/de/development/hash-generator.md): Berechnet SHA-256, SHA-512, SHA-384 und SHA-1 gleichzeitig für Text oder lokale Dateien mit Sollwert-Vergleich.
