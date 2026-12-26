---
title: "Generador aleatorio, dados y moneda"
description: "Genera números aleatorios únicos u ordenados, lanza dados de rol (D4–D100) con modificadores y lanza de 1 a 100 monedas justas con Web Crypto en local."
url: "https://xingzuoshe.cn/es/office/random-generator/"
lang: "es"
category: "Oficina y archivos"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Generador aleatorio, dados y moneda

> Genera números aleatorios únicos u ordenados, lanza dados de rol (D4–D100) con modificadores y lanza de 1 a 100 monedas justas con Web Crypto en local.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/office/random-generator/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. En «Números aleatorios» fija mínimo, máximo y cantidad, elige sin repetición u orden ascendente y copia el resultado.
2. Cambia a «Lanzar dados» para elegir D4–D100, cantidad y modificador, y consultar cada dado, la suma y el historial.
3. En «Lanzar moneda» tira entre 1 y 100 monedas y revisa las estadísticas de cara y cruz.

## Descargas y limitaciones

Cero dependencias externas; usa crypto.getRandomValues con muestreo por rechazo para garantizar aleatoriedad sin sesgo.

## Tres herramientas aleatorias con Web Crypto

| Módulo | Opciones disponibles | Garantía de imparcialidad |
| --- | --- | --- |
| Números aleatorios | Rango entero libre, 1–1000 resultados, sin repetición y ordenado | crypto.getRandomValues con muestreo por rechazo sin sesgo |
| Dados de rol | D4, D6, D8, D10, D12, D20, D100, 1–50 dados y modificador ± | Muestreo independiente por dado e historial completo |
| Cara o cruz | 1 a 100 monedas a la vez con conteo y porcentajes en vivo | Distribución justa 50/50 para sorteos y estadística |

## Preguntas frecuentes

### ¿Por qué usar Web Crypto en vez de Math.random()?

crypto.getRandomValues() usa la fuente criptográfica del sistema operativo y, junto al muestreo por rechazo, evita el sesgo de módulo en rangos arbitrarios.

### ¿Cuántos números sin repetición puedo pedir?

El límite es (máximo − mínimo + 1). Si solicitas más valores de los disponibles en el rango, la herramienta avisa al instante.

### ¿Cómo lanzo tiradas como 2d20+5?

En «Lanzar dados» selecciona D20, cantidad 2 y modificador +5 para ver cada dado, la suma base y el total final.

## Herramientas relacionadas

- [Ruleta aleatoria y grupos](https://xingzuoshe.cn/es/office/random-picker.md): Ruleta de sorteos y generador de equipos aleatorios con crypto.getRandomValues.
- [Generador de contraseñas seguras](https://xingzuoshe.cn/es/development/password-uuid.md): Genera contraseñas criptográficas por lotes con longitud configurable, exclusión de caracteres ambiguos y medidor de entropía.
- [Generador UUID y NanoID](https://xingzuoshe.cn/es/development/uuid-generator.md): Genera lotes de UUID v4, UUID v7 (RFC 9562) y NanoID en local con Web Crypto, mayúsculas, sin guiones y descarga .txt.
