---
title: "Codificador URL y visor de parámetros"
description: "Codifica y decodifica URLs en tiempo real con tabla automática de parámetros Query clave-valor."
url: "https://xingzuoshe.cn/es/development/url-encoder/"
lang: "es"
category: "Desarrollo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Codificador URL y visor de parámetros

> Codifica y decodifica URLs en tiempo real con tabla automática de parámetros Query clave-valor.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/development/url-encoder/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Elige Codificar o Decodificar y pega una URL o cadena Query.
2. Revisa la salida y la tabla de parámetros debajo.
3. Intercambia o copia el resultado.

## Descargas y limitaciones

Cero dependencias externas; todo se procesa localmente.

## Caracteres comunes en URL

| Carácter | Codificado | Nota |
| --- | --- | --- |
| Espacio | %20 / + | En queries suele usarse + o %20 |
| UTF-8 | %E6%98%9F... | Cada byte pasa a %XX |
| & / = / ? | %26 / %3D / %3F | Evita romper parámetros |

## Preguntas frecuentes

### ¿Analiza los parámetros Query automáticamente?

Sí, muestra la tabla clave-valor debajo.

### ¿Convierte + en espacio al decodificar?

Sí, compatible con formularios web.

### ¿Se envían mis URLs a algún servidor?

No, todo ocurre localmente.

## Herramientas relacionadas

- [Codificador Base64 y Data URI](https://xingzuoshe.cn/es/development/encode-hash.md): Codifica y decodifica texto UTF-8 en Base64 / URL-Safe y convierte archivos locales a Data URI sin dependencias.
- [Conversor de cURL a código](https://xingzuoshe.cn/es/development/curl-converter.md): Convierte comandos cURL a JavaScript fetch, Python requests, Go net/http y Java HttpClient en local.
- [Decodificador JWT](https://xingzuoshe.cn/es/development/jwt-decoder.md): Inspecciona tokens JWT localmente con segmentos en color, JSON de Header/Payload y estado de expiración (iat/nbf/exp).
