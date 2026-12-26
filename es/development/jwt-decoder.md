---
title: "Decodificador JWT"
description: "Inspecciona tokens JWT localmente con segmentos en color, JSON de Header/Payload y estado de expiración (iat/nbf/exp)."
url: "https://xingzuoshe.cn/es/development/jwt-decoder/"
lang: "es"
category: "Desarrollo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Decodificador JWT

> Inspecciona tokens JWT localmente con segmentos en color, JSON de Header/Payload y estado de expiración (iat/nbf/exp).

- **Herramienta interactiva**: https://xingzuoshe.cn/es/development/jwt-decoder/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Pega tu token JWT o carga el ejemplo.
2. Revisa los segmentos de color y las insignias de vigencia.
3. Inspecciona y copia Header y Payload formateados.

## Descargas y limitaciones

Cero dependencias externas; decodifica localmente sin validar firma.

## Estructura de tres partes de JWT

| Segmento | Color | Contenido |
| --- | --- | --- |
| Header | Ámbar | Algoritmo alg y tipo typ |
| Payload | Verde | Claims y marcas iat/nbf/exp |
| Signature | Gris | Firma generada en servidor |

## Preguntas frecuentes

### ¿Es seguro pegar tokens reales?

Sí, la decodificación es 100 % local sin envíos de red.

### ¿Valida la firma criptográfica?

No, solo inspecciona claims sin pedir claves secretas.

### ¿Muestra si el token caducó?

Sí, convierte exp a fecha legible y muestra insignia.

## Herramientas relacionadas

- [Codificador Base64 y Data URI](https://xingzuoshe.cn/es/development/encode-hash.md): Codifica y decodifica texto UTF-8 en Base64 / URL-Safe y convierte archivos locales a Data URI sin dependencias.
- [Generador SHA y verificador de archivos](https://xingzuoshe.cn/es/development/hash-generator.md): Calcula SHA-256, SHA-512, SHA-384 y SHA-1 simultáneamente para texto o archivos locales y compara con un hash esperado.
- [Timestamp Unix y cálculo de fechas](https://xingzuoshe.cn/es/development/timestamp-cron.md): Convierte marcas de tiempo Unix (s/ms) entre zonas horarias e ISO 8601 y calcula semana ISO y días laborables.
