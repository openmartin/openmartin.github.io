---
title: "Comparar texto"
description: "Compara dos bloques de texto o código localmente en vista paralela o unificada y copia el parche Diff."
url: "https://xingzuoshe.cn/es/development/text-diff/"
lang: "es"
category: "Desarrollo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Comparar texto

> Compara dos bloques de texto o código localmente en vista paralela o unificada y copia el parche Diff.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/development/text-diff/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Pega el texto original a la izquierda y el modificado a la derecha, o carga el ejemplo.
2. Pulsa «Comparar» y ajusta la vista o las opciones de espacios y mayúsculas.
3. Revisa las líneas añadidas, eliminadas y sin cambios, y copia el parche Unified Diff si lo necesitas.

## Descargas y limitaciones

Funciona íntegramente en la memoria del navegador sin descargas externas. Las líneas muy largas usan resaltado completo para mantener fluidez.

## Vistas y opciones de comparación

| Opción | Comportamiento | Uso habitual |
| --- | --- | --- |
| Vista paralela | Lado a lado con resaltado de palabras cambiadas | Revisar código, configuraciones y textos largos |
| Vista unificada | Formato clásico +/- en una columna | Comprobar cambios en móvil o revisar registros |
| Ignorar espacios / mayúsculas | Normaliza espacios o mayúsculas antes de comparar | Eliminar ruido de formato o indentación |
| Copiar Unified Diff | Genera parche estándar --- / +++ / @@ | Pegar en incidencias, revisiones o documentación |

## Preguntas frecuentes

### ¿Se envía el texto pegado a algún servidor?

No. El algoritmo Myers Diff se ejecuta al instante en JavaScript puro dentro de tu navegador.

### ¿Resalta cambios concretos dentro de una línea modificada?

Sí. La vista paralela resalta exactamente las palabras, números o símbolos cambiados.

### ¿Es seguro pegar fragmentos HTML o código?

Sí. Todo se renderiza como texto plano seguro mediante textContent, nunca con innerHTML.

## Herramientas relacionadas

- [Formatear JSON](https://xingzuoshe.cn/es/development/json-formatter.md): Valida, indenta o compacta JSON en tu navegador.
- [Detector de caracteres invisibles](https://xingzuoshe.cn/es/development/invisible-chars.md): Detecta y limpia espacios de ancho cero, BOM, NBSP y controles bidireccionales, normalizando comillas y espacios.
- [Probador de regex](https://xingzuoshe.cn/es/development/regex-tester.md): Prueba expresiones regulares en local con resaltado en vivo, grupos de captura, reemplazo y plantillas frecuentes.
