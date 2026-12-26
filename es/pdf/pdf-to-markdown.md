---
title: "Convertir PDF a Markdown"
description: "Reconoce texto y tablas de un PDF, compara cada página con su Markdown y exporta las imágenes detectadas."
url: "https://xingzuoshe.cn/es/pdf/pdf-to-markdown/"
lang: "es"
category: "PDF"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Convertir PDF a Markdown

> Reconoce texto y tablas de un PDF, compara cada página con su Markdown y exporta las imágenes detectadas.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/pdf/pdf-to-markdown/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Elige un PDF de hasta 100 MB y 50 páginas y revisa el original.
2. Inicia la conversión. Puedes revisar cada página en cuanto esté lista. En móvil, alterna entre el PDF y el Markdown.
3. Copia una página o el documento completo, descarga el Markdown o guarda un ZIP con sus imágenes.

## Descargas y limitaciones

Se omiten las fórmulas. Las tablas Markdown no conservan las celdas combinadas. Revisa las columnas, los diseños complejos y los escaneos de baja resolución. Desbloquea los PDF protegidos antes de convertirlos.

## Opciones de exportación y modelos

| Opción / Componente | Salida o tamaño | Uso recomendado |
| --- | --- | --- |
| Copiar página / texto completo | Markdown plano listo en el portapapeles | Pegar rápido en notas, editores o herramientas de IA |
| Descargar Markdown (.md) | Un único archivo Markdown con títulos, párrafos y tablas | Guardar en Obsidian, Notion o repositorios Git |
| Descargar Markdown e imágenes (ZIP) | Archivo .md con imágenes PNG en rutas relativas | Archivado completo sin conexión de PDF ilustrados |
| Modelos de diseño y OCR | Docling Heron INT8 (~68,5 MB) + PP-OCRv6 (~31,2 MB) | Páginas generales; TableFormer (~381,5 MB) solo se descarga si hay tablas |

## Preguntas frecuentes

### ¿Funciona también con archivos PDF escaneados (solo imagen)?

Sí. Cada página pasa por análisis de diseño y OCR para extraer texto y tablas tanto de PDF digitales como escaneados. Conviene revisar escaneos borrosos o documentos de varias columnas junto a la vista original.

### ¿Por qué se omiten las fórmulas o no se conservan celdas combinadas?

Las fórmulas matemáticas se omiten y las tablas Markdown estándar no admiten celdas combinadas. Si necesitas conservar fusiones complejas, recorta la tabla como imagen y usa «Extraer una tabla de una imagen» para exportar a Excel.

### ¿Por qué no se ven las imágenes al abrir el Markdown del ZIP?

El archivo .md enlaza a las imágenes PNG mediante rutas relativas. Descomprime todo el ZIP manteniendo su estructura de carpetas en lugar de mover solo el archivo .md.

### ¿Se pueden convertir PDF protegidos con contraseña?

No. Quita primero la contraseña del PDF en tu visor habitual antes de cargarlo aquí.

## Herramientas relacionadas

- [Extraer texto de PDF](https://xingzuoshe.cn/es/pdf/pdf-extract-text.md): Extrae texto seleccionable de PDF digitales al instante sin modelos de IA, cuenta palabras y exporta TXT.
- [Convertir PDF a imágenes](https://xingzuoshe.cn/es/pdf/pdf-to-images.md): Renderiza páginas PDF como imágenes PNG, JPG o WebP en tu navegador, elige un rango y descarga por separado o en ZIP.
- [Extraer una tabla de una imagen](https://xingzuoshe.cn/es/images/image-to-table.md): Reconoce una tabla, corrige sus celdas y expórtala a Excel, Markdown, CSV o JSON.
