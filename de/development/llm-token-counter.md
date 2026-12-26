---
title: "LLM-Token-Zähler & RAG-Chunker"
description: "Token-Schätzer ohne Abhängigkeiten mit GPT/Claude/Gemini-Kontextbalken und RAG-Chunk-Vorschau."
url: "https://xingzuoshe.cn/de/development/llm-token-counter/"
lang: "de"
category: "Entwicklertools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# LLM-Token-Zähler & RAG-Chunker

> Token-Schätzer ohne Abhängigkeiten mit GPT/Claude/Gemini-Kontextbalken und RAG-Chunk-Vorschau.

- **Interaktives Tool**: https://xingzuoshe.cn/de/development/llm-token-counter/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. Prompt, Text oder Code einfügen.
2. Kontextauslastung vergleichen.
3. Chunk-Größe und Überlappung einstellen.

## Downloads und Einschränkungen

Keine externen Abhängigkeiten (heuristische Schätzung).

## Kontextfenster

| Modell | Limit | Hinweis |
| --- | --- | --- |
| GPT-4o / o3 | 128K Tokens | Heuristik |
| Claude / Gemini | 200K / 1M Tokens | Live-Balken |

## Häufige Fragen

### Ist die Zahl exakt?

Es ist eine schnelle BPE-Näherung.

### Empfohlene Überlappung?

10–20 % der Chunk-Größe.

### Upload?

Nein, rein lokal.

## Ähnliche Tools

- [Unsichtbare Zeichen prüfen & bereinigen](https://xingzuoshe.cn/de/development/invisible-chars.md): Erkennt und entfernt Nullbreitenzeichen, BOM, NBSP und Bidi-Steuerzeichen samt Anführungszeichen-Normalisierung.
- [Textvergleich (Diff)](https://xingzuoshe.cn/de/development/text-diff.md): Vergleichen Sie zwei Texte oder Codeabschnitte lokal mit Neben-einander- oder Unified-Ansicht, Inline-Hervorhebung und Patch-Export.
- [Markdown Live-Vorschau & Export](https://xingzuoshe.cn/de/development/markdown-preview.md): Markdown lokal mit DOMPurify-Schutz bearbeiten, als HTML/.md exportieren oder als PDF drucken.
