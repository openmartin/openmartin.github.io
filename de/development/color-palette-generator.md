---
title: "Farbwähler & Farbpaletten-Generator"
description: "Konvertieren Sie HEX, RGB, HSL, OKLCH und CMYK in Echtzeit, erstellen Sie 5 Farbharmonien sowie Tailwind-Abstufungen 50–950 mit WCAG-Kontrast und CSS/JSON-Export."
url: "https://xingzuoshe.cn/de/development/color-palette-generator/"
lang: "de"
category: "Entwicklertools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Farbwähler & Farbpaletten-Generator

> Konvertieren Sie HEX, RGB, HSL, OKLCH und CMYK in Echtzeit, erstellen Sie 5 Farbharmonien sowie Tailwind-Abstufungen 50–950 mit WCAG-Kontrast und CSS/JSON-Export.

- **Interaktives Tool**: https://xingzuoshe.cn/de/development/color-palette-generator/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. Wählen Sie eine Basisfarbe über Farbwähler, Eingabefeld, Bildschirm-Pipette oder Zufallsfarbe und sehen Sie HEX, RGB, HSL, OKLCH und CMYK synchron.
2. Erkunden Sie komplementäre, analoge, triadische, teilkomplementäre und monochrome Harmonien; ein Klick auf ein Farbfeld kopiert den HEX-Wert.
3. Prüfen Sie die 50–950-Abstufung samt WCAG-Kontrastabzeichen und kopieren Sie :root-CSS-Variablen, Tailwind-Konfiguration oder JSON.

## Downloads und Einschränkungen

Keine externen Abhängigkeiten; alle Farbberechnungen laufen lokal. Die EyeDropper-Pipette wird vor allem in Desktop-Chromium-Browsern unterstützt.

## Farbräume, Harmonien und Code-Export

| Bereich | Leistung | Praxisnutzen |
| --- | --- | --- |
| 5 Farbmodelle | HEX, RGB, HSL, OKLCH und CMYK live synchron | Web-CSS, modernes OKLCH und Druck-Orientierung |
| 5 Farbharmonien | Komplementär, Analog, Triadisch, Teilkomplementär, Monochrom | Stimmige Marken- und Akzentfarben finden |
| Tailwind 50–950 | 11 Helligkeitsstufen samt WCAG-Kontrast für Weiß & Schwarz | Barrierefreie UI-Tokens und Hover-Zustände |
| Code-Export | :root-CSS-Variablen, Tailwind-Config oder JSON kopieren | Direkt einsatzbereit im Frontend-Projekt |

## Häufige Fragen

### Warum lohnt sich OKLCH zusätzlich zu HEX und HSL?

OKLCH ist wahrnehmungsgleichmäßig: gleiche Helligkeit L wirkt über alle Farbtöne hinweg ausgewogen und erzeugt deutlich sauberere UI-Paletten als HSL.

### Was zeigen die Kontrastwerte auf den 50–950-Karten?

Sie berechnen nach WCAG 2.1 das Kontrastverhältnis zu weißem und schwarzem Text, damit Sie sofort AA-Lesbarkeit (≥4,5:1) erkennen.

### Warum funktioniert die Bildschirm-Pipette nicht in jedem Browser?

Die EyeDropper API wird derzeit vorwiegend in Desktop-Chromium-Browsern (Chrome, Edge) unterstützt; Farbwähler und Code-Eingabe funktionieren überall.

## Ähnliche Tools

- [WCAG-Kontrastprüfer](https://xingzuoshe.cn/de/development/color-contrast.md): WCAG 2.1 AA/AAA-Kontrastprüfung mit Live-Vorschau und HEX/RGB/HSL/OKLCH-Umrechnung.
- [Bild-Farbwähler & Palette](https://xingzuoshe.cn/de/images/image-color-picker.md): Dominante Farbpaletten und exakte Pixelfarben lokal auslesen: HEX, RGB, HSL, OKLCH, CSS-Variablen und Pipette.
- [CSS-Generator: Verlauf, Schatten & Glas](https://xingzuoshe.cn/de/development/css-generator.md): Visueller Generator für Farbverläufe, box-shadow und Glassmorphismus-Effekte mit Live-Vorschau.
