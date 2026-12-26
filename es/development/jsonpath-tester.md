---
title: "Probador JSONPath en línea"
description: "Ejecuta consultas JSONPath en tiempo real ($.a.b, [*], [0], $..key) localmente con preajustes y copia rápida."
url: "https://xingzuoshe.cn/es/development/jsonpath-tester/"
lang: "es"
category: "Desarrollo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Probador JSONPath en línea

> Ejecuta consultas JSONPath en tiempo real ($.a.b, [*], [0], $..key) localmente con preajustes y copia rápida.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/development/jsonpath-tester/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Pega JSON a la izquierda y escribe la consulta JSONPath.
2. Revisa las coincidencias y el contador en vivo.
3. Copia el resultado extraído.

## Descargas y limitaciones

Cero dependencias externas.

## Guía rápida de JSONPath

| Expresión | Significado | Ejemplo |
| --- | --- | --- |
| $.a.b | Ruta directa | $.user.name |
| $.items[*].id | Comodín en array | $.items[*].title |
| $..price | Búsqueda recursiva | $..id |

## Preguntas frecuentes

### ¿Evalúa en tiempo real?

Sí, actualiza coincidencias automáticamente al escribir.

### ¿Por qué devuelve siempre un array?

Es la convención estándar de JSONPath.

### ¿Se sube el JSON?

No, todo ocurre localmente.

## Herramientas relacionadas

- [JSON a tipos de código](https://xingzuoshe.cn/es/development/json-to-types.md): Convierte JSON a TypeScript, Zod, JSON Schema, Go struct, Rust Serde, Python Pydantic y Java class sin dependencias.
- [Formatear JSON](https://xingzuoshe.cn/es/development/json-formatter.md): Valida, indenta o compacta JSON en tu navegador.
- [Herramientas XML y XPath](https://xingzuoshe.cn/es/development/xml-tools.md): Formatea/comprime XML, convierte XML a JSON, ejecuta XPath y codifica/decodifica entidades HTML.
