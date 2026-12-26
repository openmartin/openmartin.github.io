---
title: "Generador UUID y NanoID"
description: "Genera lotes de UUID v4, UUID v7 (RFC 9562) y NanoID en local con Web Crypto, mayúsculas, sin guiones y descarga .txt."
url: "https://xingzuoshe.cn/es/development/uuid-generator/"
lang: "es"
category: "Desarrollo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Generador UUID y NanoID

> Genera lotes de UUID v4, UUID v7 (RFC 9562) y NanoID en local con Web Crypto, mayúsculas, sin guiones y descarga .txt.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/development/uuid-generator/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Elige UUID v4, UUID v7 o NanoID.
2. Define cantidad (1–50), mayúsculas o sin guiones.
3. Copia individualmente, todo o descarga .txt.

## Descargas y limitaciones

Cero dependencias externas con crypto.getRandomValues.

## UUID v4 vs UUID v7 vs NanoID

| Formato | Propiedades | Ideal para |
| --- | --- | --- |
| UUID v4 | 122 bits aleatorios | IDs distribuidos generales |
| UUID v7 (RFC 9562) | Timestamp 48 bits + azar | Claves primarias ordenables |
| NanoID | 21 caracteres URL-safe | Enlaces cortos |

## Preguntas frecuentes

### ¿Ventaja de UUID v7 frente a v4?

Es ordenable por tiempo y mejora los índices B-tree en bases de datos.

### ¿Son criptográficamente seguros?

Sí, usan crypto.getRandomValues localmente.

### ¿Puedo quitar guiones o descargar?

Sí, con las casillas y el botón Descargar .txt.

## Herramientas relacionadas

- [Generador de contraseñas seguras](https://xingzuoshe.cn/es/development/password-uuid.md): Genera contraseñas criptográficas por lotes con longitud configurable, exclusión de caracteres ambiguos y medidor de entropía.
- [Codificador Base64 y Data URI](https://xingzuoshe.cn/es/development/encode-hash.md): Codifica y decodifica texto UTF-8 en Base64 / URL-Safe y convierte archivos locales a Data URI sin dependencias.
- [Generador SHA y verificador de archivos](https://xingzuoshe.cn/es/development/hash-generator.md): Calcula SHA-256, SHA-512, SHA-384 y SHA-1 simultáneamente para texto o archivos locales y compara con un hash esperado.
