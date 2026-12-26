---
title: "Linux-chmod-Rechner"
description: "Interaktive R/W/X-Matrix für Owner/Group/Other mit Oktal- und Symbol-Umrechnung sowie Befehlskopie."
url: "https://xingzuoshe.cn/de/development/chmod-calculator/"
lang: "de"
category: "Entwicklertools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Linux-chmod-Rechner

> Interaktive R/W/X-Matrix für Owner/Group/Other mit Oktal- und Symbol-Umrechnung sowie Befehlskopie.

- **Interaktives Tool**: https://xingzuoshe.cn/de/development/chmod-calculator/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. R/W/X-Häkchen setzen oder Oktalwert (z. B. 755) eingeben.
2. Oder gängige Vorlage wählen.
3. Symbolische Rechte oder chmod-Befehl kopieren.

## Downloads und Einschränkungen

Ohne externe Downloads; Standard-Unix-Rechte 000–777.

## Häufige Linux-chmod-Werte

| Oktal | Symbolisch | Einsatz |
| --- | --- | --- |
| 755 | rwxr-xr-x | Verzeichnisse & Skripte |
| 644 | rw-r--r-- | Normale Dateien & Konfigs |
| 600 / 400 | rw------- / r-------- | SSH-Schlüssel & Geheimnisse |

## Häufige Fragen

### Unterschied zwischen 755 und 644?

755 erlaubt das Ausführen/Betreten; 644 eignet sich für reguläre Dateien.

### Warum 600 für SSH-Keys?

OpenSSH lehnt für andere lesbare private Schlüssel ab.

### Synchronisiert es in beide Richtungen?

Ja, Oktaleingabe aktualisiert alle Häkchen sofort.

## Ähnliche Tools

- [IPv4-CIDR-Subnetzrechner](https://xingzuoshe.cn/de/development/net-chmod-calc.md): Berechnet Netzadresse, Broadcast, Subnetzmaske, Wildcard, nutzbare Hosts und Binärmaske lokal ohne Abhängigkeiten.
- [.gitignore-Generator](https://xingzuoshe.cn/de/development/gitignore-generator.md): 22 kuratierte Vorlagen für Sprachen, Frameworks, IDEs und Betriebssysteme ohne Duplikate kombinieren.
- [Zahlensystem-Umrechner (BigInt)](https://xingzuoshe.cn/de/office/base-converter.md): BigInt-Umrechner für beliebige Basen (2–36) mit synchroner BIN-, OCT-, DEC-, HEX-, BASE32- und BASE36-Ansicht.
