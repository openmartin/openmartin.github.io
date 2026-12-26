---
title: "Contador de Tokens LLM y Chunks RAG"
description: "Estimador de tokens sin dependencias con barras de contexto GPT/Claude/Gemini y vista previa de bloques RAG."
url: "https://xingzuoshe.cn/es/development/llm-token-counter/"
lang: "es"
category: "Desarrollo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Contador de Tokens LLM y Chunks RAG

> Estimador de tokens sin dependencias con barras de contexto GPT/Claude/Gemini y vista previa de bloques RAG.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/development/llm-token-counter/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Pega tu prompt, texto o código.
2. Compara el uso frente a las ventanas de contexto.
3. Ajusta tamaño de bloque y solapamiento RAG.

## Descargas y limitaciones

Cero dependencias externas; estimación heurística aproximada.

## Ventanas de contexto

| Modelo | Límite | Nota |
| --- | --- | --- |
| GPT-4o / o3 | 128K tokens | Estimación heurística |
| Claude / Gemini | 200K / 1M tokens | Barra en vivo |

## Preguntas frecuentes

### ¿Es exacto?

Es una aproximación rápida tipo BPE.

### ¿Qué solapamiento RAG?

10%–20% del tamaño de bloque.

### ¿Se suben los prompts?

No, todo ocurre en local.

## Herramientas relacionadas

- [Detector de caracteres invisibles](https://xingzuoshe.cn/es/development/invisible-chars.md): Detecta y limpia espacios de ancho cero, BOM, NBSP y controles bidireccionales, normalizando comillas y espacios.
- [Comparar texto](https://xingzuoshe.cn/es/development/text-diff.md): Compara dos bloques de texto o código localmente en vista paralela o unificada y copia el parche Diff.
- [Vista previa y exportación Markdown](https://xingzuoshe.cn/es/development/markdown-preview.md): Edita y previsualiza Markdown en tiempo real con limpieza DOMPurify, exportación HTML/.md e impresión a PDF.
