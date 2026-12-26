---
title: "Java Decompiler"
description: "Decompile Java .class, JAR and WAR files locally in your browser with CFR and Vineflower engines, package browsing, syntax highlighting and full .java ZIP export."
url: "https://xingzuoshe.cn/en/development/java-decompiler/"
lang: "en"
category: "Developer tools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Java Decompiler

> Decompile Java .class, JAR and WAR files locally in your browser with CFR and Vineflower engines, package browsing, syntax highlighting and full .java ZIP export.

- **Interactive tool**: https://xingzuoshe.cn/en/development/java-decompiler/
- **Local processing**: Files and inputs are processed locally in your browser without server uploads.

## How to use

1. Drop or choose one or more .class, JAR, WAR, EAR or ZIP files (up to 200 MB total), or click Try sample.
2. Browse classes grouped by package or search by name, then select any class to inspect its Java version and highlighted source.
3. Switch between CFR 0.152 and Vineflower 1.12 at any time, copy code, download a single .java file or export all sources as a ZIP.

## Downloads and limitations

Loads CFR (about 3.1–6.4 MB) or Vineflower (about 3.8–4.3 MB) plus fflate on demand from jsDelivr, cached by the browser afterward. Nested dependency JARs inside fat JARs/WARs are not unpacked automatically; obfuscated bytecode without debug info retains synthetic names.

## Built-in decompiler engines compared

| Engine | Strengths | Best for |
| --- | --- | --- |
| CFR 0.152 | Broad compatibility across Java 8 to modern bytecode with resilient control-flow recovery | Inspecting third-party JARs and legacy or mixed-version class files |
| Vineflower 1.12 | Modern Fernflower fork with idiomatic output for records, switch expressions, generics and lambdas | Reading Java 17/21 bytecode with cleaner hand-written style output |

## Frequently asked questions

### Are my .class or JAR files uploaded to a server?

No. Archive extraction, class header parsing and CFR/Vineflower decompilation all run locally inside a browser Web Worker.

### Does it work with Spring Boot fat JARs or WAR archives?

Yes. It automatically reads classes from top-level packages as well as BOOT-INF/classes and WEB-INF/classes. Nested dependency JARs are skipped to keep memory usage bounded; extract and open a nested JAR directly if needed.

### Why are inner classes (Outer$Inner.class) not listed separately?

When the enclosing outer class is present, the decompiler merges nested and anonymous classes into the outer class source automatically. Uploading a standalone inner .class file still lists and decompiles it directly.

### What if a class fails to decompile or looks awkward?

Switch the engine dropdown between CFR 0.152 and Vineflower 1.12. Because each engine reconstructs control flow and syntax sugar differently, trying the other engine often produces cleaner output.

## Related tools

- [ZIP / TAR Archive Tool](https://xingzuoshe.cn/en/office/archive-tool.md): Inspect and extract ZIP, TAR and TAR.GZ files individually or pack multiple local files into ZIP or TAR in your browser.
- [JSON to Code Types](https://xingzuoshe.cn/en/development/json-to-types.md): Zero-dependency converter turning JSON into TypeScript interfaces, Zod schemas, JSON Schema, Go structs, Rust Serde, Python Pydantic and Java classes.
- [Text Diff Checker](https://xingzuoshe.cn/en/development/text-diff.md): Compare two blocks of text or code locally with side-by-side or unified views, inline highlights and patch export.
