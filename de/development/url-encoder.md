---
title: "URL-Encoder & Query-Parser"
description: "URL-Prozentkodierung/-dekodierung in Echtzeit mit automatischer Query-Parameter-Tabelle."
url: "https://xingzuoshe.cn/de/development/url-encoder/"
lang: "de"
category: "Entwicklertools"
price: "Free"
privacy: "Browser-local, zero upload"
---

# URL-Encoder & Query-Parser

> URL-Prozentkodierung/-dekodierung in Echtzeit mit automatischer Query-Parameter-Tabelle.

- **Interaktives Tool**: https://xingzuoshe.cn/de/development/url-encoder/
- **Lokale Verarbeitung**: Dateien und Eingaben werden lokal im Browser verarbeitet, ohne Upload.

## So funktioniert es

1. Kodieren/Dekodieren wählen und URL eingeben.
2. Ausgabe und aufgeschlüsselte Parameter prüfen.
3. Tauschen oder kopieren.

## Downloads und Einschränkungen

Ohne externe Downloads.

## Häufige URL-Kodierungen

| Zeichen | Kodiert | Hinweis |
| --- | --- | --- |
| Leerzeichen | %20 / + | In Queries oft + oder %20 |
| UTF-8 | %E6%98%9F... | Jedes Byte wird zu %XX |
| & / = / ? | %26 / %3D / %3F | Schützt Trennzeichen |

## Häufige Fragen

### Werden Query-Parameter automatisch zerlegt?

Ja, die Tabelle unten zeigt alle Schlüssel-Wert-Paare.

### Wird + beim Dekodieren zum Leerzeichen?

Ja, gemäß Formular-Kodierung.

### Werden sensible URLs hochgeladen?

Nein, alles bleibt lokal im Browser.

## Ähnliche Tools

- [Base64-Encoder & Data-URI](https://xingzuoshe.cn/de/development/encode-hash.md): UTF-8 Base64 und URL-Safe lokal im Browser kodieren/dekodieren sowie Dateien per Drag-and-drop in Data-URIs umwandeln.
- [cURL-zu-Code-Konverter](https://xingzuoshe.cn/de/development/curl-converter.md): Wandelt cURL-Befehle lokal in JavaScript fetch, Python requests, Go net/http und Java HttpClient um.
- [JWT-Token-Decoder](https://xingzuoshe.cn/de/development/jwt-decoder.md): Dekodiert JWT-Tokens lokal mit farbigen Segmenten, Header/Payload-JSON und Ablauf-Badges (iat/nbf/exp).
