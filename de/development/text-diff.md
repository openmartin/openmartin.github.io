---
title: "Textvergleich (Diff)"
description: "Vergleichen Sie zwei Texte oder Codeabschnitte lokal mit Neben-einander- oder Unified-Ansicht, Inline-Hervorhebung und Patch-Export."
url: "https://xingzuoshe.cn/de/development/text-diff/"
lang: "de"
category: "Entwicklertools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Textvergleich (Diff)

> Vergleichen Sie zwei Texte oder Codeabschnitte lokal mit Neben-einander- oder Unified-Ansicht, Inline-Hervorhebung und Patch-Export.

- **Interaktives Tool**: https://xingzuoshe.cn/de/development/text-diff/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. Fügen Sie links den Originaltext und rechts den geänderten Text ein oder laden Sie das Beispiel.
2. Klicken Sie auf „Vergleichen“ und wählen Sie Ansicht, Leerzeichen- oder Groß-/Kleinschreibungs-Optionen.
3. Prüfen Sie hinzugefügte, entfernte und unveränderte Zeilen und kopieren Sie bei Bedarf den Unified-Diff-Patch.

## Downloads und Einschränkungen

Läuft vollständig im Browserspeicher ohne Downloads. Sehr lange Zeilen nutzen Vollzeilen-Hervorhebung für flüssige Darstellung.

## Ansichten und Vergleichsoptionen

| Option | Funktion | Typische Nutzung |
| --- | --- | --- |
| Nebeneinander | Zwei Spalten mit Wort-Hervorhebung | Konfigurationen, Texte und Code auf dem Desktop |
| Unified-Ansicht | Kompakte +/- Liste in einer Spalte | Mobile Ansicht und Logs |
| Leerzeichen / Groß-Kleinschreibung | Ignoriert Formatierungsunterschiede | Einrückungs-Rauschen ausblenden |
| Unified Diff kopieren | Erzeugt Standard-Patch (--- / +++ / @@) | Für Reviews, Issues und Dokumentation |

## Häufige Fragen

### Werden meine Texte auf einen Server hochgeladen?

Nein. Der Vergleich läuft komplett lokal in reinem JavaScript im Browser.

### Werden Änderungen innerhalb einer Zeile markiert?

Ja. Die Parallelansicht hebt geänderte Wörter und Zahlen präzise hervor.

### Ist das Einfügen von HTML- oder Code-Snippets sicher?

Ja. Alle Eingaben werden ausschließlich via textContent sicher dargestellt.

## Ähnliche Tools

- [JSON-Formatter](https://xingzuoshe.cn/de/development/json-formatter.md): Prüfen, formatieren oder minifizieren Sie JSON in Ihrem Browser.
- [Unsichtbare Zeichen prüfen & bereinigen](https://xingzuoshe.cn/de/development/invisible-chars.md): Erkennt und entfernt Nullbreitenzeichen, BOM, NBSP und Bidi-Steuerzeichen samt Anführungszeichen-Normalisierung.
- [Regex-Tester](https://xingzuoshe.cn/de/development/regex-tester.md): Reguläre Ausdrücke lokal mit Live-Hervorhebung, Gruppen-Tabelle, Ersetzen und Vorlagen testen.
