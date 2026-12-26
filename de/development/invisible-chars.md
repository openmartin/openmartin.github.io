---
title: "Unsichtbare Zeichen prüfen & bereinigen"
description: "Erkennt und entfernt Nullbreitenzeichen, BOM, NBSP und Bidi-Steuerzeichen samt Anführungszeichen-Normalisierung."
url: "https://xingzuoshe.cn/de/development/invisible-chars/"
lang: "de"
category: "Entwicklertools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Unsichtbare Zeichen prüfen & bereinigen

> Erkennt und entfernt Nullbreitenzeichen, BOM, NBSP und Bidi-Steuerzeichen samt Anführungszeichen-Normalisierung.

- **Interaktives Tool**: https://xingzuoshe.cn/de/development/invisible-chars/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. Text einfügen oder Beispiel laden.
2. Markierte Unicode-Codepoints prüfen.
3. Bereinigen oder kopieren.

## Downloads und Einschränkungen

Keine externen Abhängigkeiten.

## Typische Zeichen

| Code | Name | Wirkung |
| --- | --- | --- |
| U+200B / U+FEFF | ZWSP / BOM | Stört Vergleiche & Parser |
| U+00A0 / U+202E | NBSP / RLO | Layout-/Anzeigefehler |

## Häufige Fragen

### Warum bricht kopierter Code?

Häufig durch ZWSP, BOM oder falsche Anführungszeichen.

### Sicher für Emojis?

Ja, nur Steuerzeichen werden entfernt.

### Offline?

Ja, null Abhängigkeiten.

## Ähnliche Tools

- [Textvergleich (Diff)](https://xingzuoshe.cn/de/development/text-diff.md): Vergleichen Sie zwei Texte oder Codeabschnitte lokal mit Neben-einander- oder Unified-Ansicht, Inline-Hervorhebung und Patch-Export.
- [Regex-Tester](https://xingzuoshe.cn/de/development/regex-tester.md): Reguläre Ausdrücke lokal mit Live-Hervorhebung, Gruppen-Tabelle, Ersetzen und Vorlagen testen.
- [Text-Stapelverarbeitung](https://xingzuoshe.cn/de/office/text-utilities.md): Zeilen deduplizieren, sortieren, bereinigen, Präfix/Suffix anfügen und Schreibweisen (camel/snake/kebab) lokal umwandeln.
