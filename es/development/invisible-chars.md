---
title: "Detector de caracteres invisibles"
description: "Detecta y limpia espacios de ancho cero, BOM, NBSP y controles bidireccionales, normalizando comillas y espacios."
url: "https://xingzuoshe.cn/es/development/invisible-chars/"
lang: "es"
category: "Desarrollo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Detector de caracteres invisibles

> Detecta y limpia espacios de ancho cero, BOM, NBSP y controles bidireccionales, normalizando comillas y espacios.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/development/invisible-chars/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Pega el texto o carga el ejemplo.
2. Inspecciona las insignias Unicode resaltadas.
3. Limpia o copia el texto normalizado.

## Descargas y limitaciones

Cero dependencias externas.

## Caracteres ocultos

| Código | Nombre | Impacto |
| --- | --- | --- |
| U+200B / U+FEFF | ZWSP / BOM | Rompe comparaciones y parsers |
| U+00A0 / U+202E | NBSP / RLO | Errores visuales |

## Preguntas frecuentes

### ¿Por qué falla el código copiado?

Por ZWSP, BOM o comillas tipográficas.

### ¿Seguro para emojis?

Sí, solo limpia controles específicos.

### ¿Sin conexión?

Sí, cero dependencias.

## Herramientas relacionadas

- [Comparar texto](https://xingzuoshe.cn/es/development/text-diff.md): Compara dos bloques de texto o código localmente en vista paralela o unificada y copia el parche Diff.
- [Probador de regex](https://xingzuoshe.cn/es/development/regex-tester.md): Prueba expresiones regulares en local con resaltado en vivo, grupos de captura, reemplazo y plantillas frecuentes.
- [Utilidades de texto por lotes](https://xingzuoshe.cn/es/office/text-utilities.md): Deduplica, ordena, invierte, limpia líneas vacías, añade prefijos/sufijos y cambia formato (camel/snake/kebab) sin dependencias.
