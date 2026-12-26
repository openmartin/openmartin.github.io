---
title: "Java-Decompiler"
description: "Dekompilieren Sie Java-.class-, JAR- und WAR-Dateien lokal im Browser mit CFR und Vineflower, Paketbrowser, Syntaxhervorhebung und komplettem .java-ZIP-Export."
url: "https://xingzuoshe.cn/de/development/java-decompiler/"
lang: "de"
category: "Entwicklertools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Java-Decompiler

> Dekompilieren Sie Java-.class-, JAR- und WAR-Dateien lokal im Browser mit CFR und Vineflower, Paketbrowser, Syntaxhervorhebung und komplettem .java-ZIP-Export.

- **Interaktives Tool**: https://xingzuoshe.cn/de/development/java-decompiler/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. Ziehen oder wählen Sie eine oder mehrere .class-, JAR-, WAR-, EAR- oder ZIP-Dateien (insgesamt bis 200 MB) oder klicken Sie auf Beispiel testen.
2. Durchsuchen Sie die nach Paketen gruppierten Klassen und klicken Sie auf eine Klasse, um Java-Version und hervorgehobenen Quellcode anzuzeigen.
3. Wechseln Sie jederzeit zwischen CFR 0.152 und Vineflower 1.12, kopieren Sie den Code, laden Sie eine einzelne .java-Datei herunter oder exportieren Sie alles als ZIP.

## Downloads und Einschränkungen

Lädt CFR (ca. 3,1–6,4 MB) oder Vineflower (ca. 3,8–4,3 MB) sowie fflate bei Bedarf über jsDelivr und nutzt danach den Browser-Cache. Verschachtelte JARs in Fat-JAR/WAR-Archiven werden nicht automatisch entpackt; obfuskierter Bytecode ohne Debug-Infos behält generierte Namen.

## Vergleich der integrierten Decompiler-Engines

| Engine | Stärken | Besonders geeignet für |
| --- | --- | --- |
| CFR 0.152 | Hohe Kompatibilität von Java 8 bis modernem Bytecode und robuste Kontrollfluss-Rekonstruktion | Untersuchen von Drittanbieter-JARs sowie älteren oder gemischten Klassendateien |
| Vineflower 1.12 | Moderne Fernflower-Weiterentwicklung mit sehr lesbarem Code für Records, Switch-Ausdrücke und Lambdas | Lesen von modernem Java-17/21-Bytecode im handgeschriebenen Stil |

## Häufige Fragen

### Werden meine .class- oder JAR-Dateien auf einen Server hochgeladen?

Nein. Entpacken, Class-Header-Analyse sowie die Dekompilierung mit CFR oder Vineflower laufen vollständig lokal in einem Browser-Web-Worker.

### Funktionieren Spring-Boot-Fat-JARs oder WAR-Archive?

Ja. Klassen aus dem Hauptpaket sowie aus BOOT-INF/classes und WEB-INF/classes werden direkt eingelesen. Verschachtelte Abhängigkeits-JARs werden nicht automatisch entpackt.

### Warum erscheinen innere Klassen (Outer$Inner.class) nicht einzeln?

Ist die umschließende Klasse vorhanden, fügt der Decompiler innere und anonyme Klassen automatisch dort ein. Einzelne hochgeladene innere .class-Dateien werden weiterhin direkt angezeigt.

### Was tun, wenn eine Klasse fehlerhaft dekompiliert wird?

Wechseln Sie oben zwischen CFR 0.152 und Vineflower 1.12 – beide Engines nutzen unterschiedliche Strategien und ergänzen sich oft sehr gut.

## Ähnliche Tools

- [ZIP-/TAR-Archivtool](https://xingzuoshe.cn/de/office/archive-tool.md): ZIP-, TAR- und TAR.GZ-Archive lokal öffnen, einzelne Dateien laden oder eigene Archive erstellen.
- [JSON zu Code-Typen](https://xingzuoshe.cn/de/development/json-to-types.md): Erzeugt aus JSON lokal TypeScript-Interfaces, Zod, JSON Schema, Go Structs, Rust Serde, Python Pydantic und Java-Klassen.
- [Textvergleich (Diff)](https://xingzuoshe.cn/de/development/text-diff.md): Vergleichen Sie zwei Texte oder Codeabschnitte lokal mit Neben-einander- oder Unified-Ansicht, Inline-Hervorhebung und Patch-Export.
