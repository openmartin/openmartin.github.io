---
title: "Zufallszahlen, Würfel & Münzwurf"
description: "Erzeugen Sie kryptografisch faire Zufallszahlen (einmalig/sortiert), würfeln Sie mit Rollenspiel-Würfeln (W4–W100) samt Modifikator und werfen Sie 1–100 Münzen lokal."
url: "https://xingzuoshe.cn/de/office/random-generator/"
lang: "de"
category: "Büro & Dateien"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Zufallszahlen, Würfel & Münzwurf

> Erzeugen Sie kryptografisch faire Zufallszahlen (einmalig/sortiert), würfeln Sie mit Rollenspiel-Würfeln (W4–W100) samt Modifikator und werfen Sie 1–100 Münzen lokal.

- **Interaktives Tool**: https://xingzuoshe.cn/de/office/random-generator/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. Legen Sie unter „Zufallszahlen“ Minimum, Maximum und Anzahl fest, wählen Sie optional eindeutig oder sortiert und kopieren Sie die Ausgabe.
2. Wählen Sie unter „Würfeln“ W4, W6, W8, W10, W12, W20 oder W100, Anzahl und Modifikator, um Einzelwürfe, Summe und Verlauf zu sehen.
3. Werfen Sie unter „Münzwurf“ 1 bis 100 Münzen gleichzeitig und prüfen Sie Kopf/Zahl-Statistik in Prozent.

## Downloads und Einschränkungen

Keine externen Abhängigkeiten; nutzt crypto.getRandomValues mit Verwerfungsmethode gegen Modulo-Verzerrung.

## Drei Zufallsmodule mit Web-Crypto-Sicherheit

| Modul | Optionen | Fairness-Verfahren |
| --- | --- | --- |
| Zufallszahlen | Beliebiger Bereich, 1–1000 Zahlen, eindeutig & sortiert | crypto.getRandomValues mit Verwerfungsmethode ohne Modulo-Bias |
| Würfeln | W4, W6, W8, W10, W12, W20, W100, 1–50 Würfel & Modifikator | Unabhängiger kryptografischer Wurf pro Würfel samt Verlauf |
| Münzwurf | 1–100 Münzen gleichzeitig mit Kopf/Zahl-Statistik | Unverzerrte 50/50-Verteilung für Experimente und Entscheidungen |

## Häufige Fragen

### Warum Web Crypto statt Math.random()?

crypto.getRandomValues() greift auf den kryptografischen Zufallsgenerator des Systems zu und verhindert mittels Verwerfungssampling jegliche Modulo-Verzerrung.

### Wie viele eindeutige Zahlen lassen sich maximal erzeugen?

Bei aktivierter Option „Ohne Wiederholung“ darf die Anzahl höchstens (Maximum − Minimum + 1) betragen.

### Wie würfle ich Rollenspiel-Formeln wie 2W20+5?

Wählen Sie unter „Würfeln“ W20, Anzahl 2 und Modifikator +5, um jeden Einzelwurf, Rohsumme und Endwert sofort zu sehen.

## Ähnliche Tools

- [Zufallsrad & Gruppengenerator](https://xingzuoshe.cn/de/office/random-picker.md): Faires Glücksrad und zufällige Teambildung mit crypto.getRandomValues.
- [Passwort-Generator](https://xingzuoshe.cn/de/development/password-uuid.md): Kryptografische Passwörter per Web Crypto mit Längenregler, Zeichensatzwahl, Filter für verwechselbare Zeichen und Entropie-Anzeige.
- [UUID- & NanoID-Generator](https://xingzuoshe.cn/de/development/uuid-generator.md): Erzeugt UUID v4, zeitgeordnete RFC-9562 UUID v7 und NanoID per Web Crypto mit Großschrift, ohne Bindestriche und TXT-Export.
