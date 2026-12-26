---
title: "Generador SHA y verificador de archivos"
description: "Calcula SHA-256, SHA-512, SHA-384 y SHA-1 simultáneamente para texto o archivos locales y compara con un hash esperado."
url: "https://xingzuoshe.cn/es/development/hash-generator/"
lang: "es"
category: "Desarrollo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Generador SHA y verificador de archivos

> Calcula SHA-256, SHA-512, SHA-384 y SHA-1 simultáneamente para texto o archivos locales y compara con un hash esperado.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/development/hash-generator/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Escribe texto o arrastra un archivo local para calcular los 4 resúmenes SHA.
2. Activa mayúsculas si lo necesitas y copia cualquier hash.
3. Pega el hash esperado abajo para comprobar coincidencia.

## Descargas y limitaciones

Cero dependencias externas con Web Crypto API; sin subidas.

## Algoritmos SHA comparados

| Algoritmo | Longitud hex | Uso |
| --- | --- | --- |
| SHA-256 | 64 caracteres | Estándar de verificación |
| SHA-512 / SHA-384 | 128 / 96 | Integridad de alta seguridad |
| SHA-1 | 40 | Solo compatibilidad heredada |

## Preguntas frecuentes

### ¿Se suben los archivos?

No, se calculan localmente con Web Crypto API.

### ¿Cómo comparar con un hash oficial?

Pega el valor esperado abajo y la fila coincidente se resaltará.

### ¿Admite mayúsculas?

Sí, activa la casilla Mayúsculas arriba.

## Herramientas relacionadas

- [Codificador Base64 y Data URI](https://xingzuoshe.cn/es/development/encode-hash.md): Codifica y decodifica texto UTF-8 en Base64 / URL-Safe y convierte archivos locales a Data URI sin dependencias.
- [Generador de contraseñas seguras](https://xingzuoshe.cn/es/development/password-uuid.md): Genera contraseñas criptográficas por lotes con longitud configurable, exclusión de caracteres ambiguos y medidor de entropía.
- [Decodificador JWT](https://xingzuoshe.cn/es/development/jwt-decoder.md): Inspecciona tokens JWT localmente con segmentos en color, JSON de Header/Payload y estado de expiración (iat/nbf/exp).
