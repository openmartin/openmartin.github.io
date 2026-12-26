---
title: "Quitar el fondo de una imagen"
description: "Aísla el sujeto con BiRefNet Lite 512 y descarga un PNG transparente con las dimensiones originales."
url: "https://xingzuoshe.cn/es/images/background-remover/"
lang: "es"
category: "Imágenes"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Quitar el fondo de una imagen

> Aísla el sujeto con BiRefNet Lite 512 y descarga un PNG transparente con las dimensiones originales.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/images/background-remover/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Elige una imagen JPG, PNG o WebP.
2. Pulsa «Quitar fondo». La herramienta usa WebGPU y float16 cuando están disponibles o recurre a la CPU.
3. Compara los bordes del sujeto con la foto original y descarga el PNG.

## Descargas y limitaciones

Los pesos del modelo ocupan unos 98,5 MB en Float16 o 191,9 MB en Float32. El primer uso requiere conexión a ModelScope. La resolución de 512 puede perder detalles en el pelo fino y en los bordes transparentes.

## Modos de ejecución local

| Motor | Tamaño del modelo | Compatibilidad y velocidad |
| --- | --- | --- |
| WebGPU + Float16 (automático) | Unos 98,5 MB | Navegadores modernos con WebGPU y float16; más rápido y ligero |
| CPU + Float32 (respaldo) | Unos 191,9 MB | Funciona cuando WebGPU no está disponible; más lento en imágenes grandes |

## Preguntas frecuentes

### ¿Se reduce la resolución de la foto al quitar el fondo?

No. Aunque BiRefNet Lite calcula la máscara a resolución 512, el PNG transparente descargado conserva las dimensiones exactas de la imagen original.

### ¿Por qué el pelo fino o el cristal pueden necesitar retoques?

Un modelo de resolución 512 recorta muy bien productos y retratos definidos, pero los cabellos muy finos o bordes semitransparentes pueden dejar pequeños restos.

### ¿Se suben mis imágenes a algún servidor?

No. Solo se descargan los pesos del modelo desde ModelScope en el primer uso; el recorte y la exportación en PNG ocurren localmente (JPG, PNG o WebP hasta 50 MB).

## Herramientas relacionadas

- [Recortar imágenes](https://xingzuoshe.cn/es/images/image-crop-merge.md): Recorta fotos por proporción libre, formatos estándar o foto de carné con rotación, espejo y regla de tercios.
- [Filtros y ajustes de imagen](https://xingzuoshe.cn/es/images/image-filters.md): Ajusta brillo, contraste, saturación, matiz, sepia, escala de grises, inversión, desenfoque y esquinas redondeadas.
- [Compresor de imágenes por lotes](https://xingzuoshe.cn/es/images/image-compressor.md): Comprime y redimensiona varias imágenes JPG, PNG, WebP o HEIC en local por calidad, lado máximo o tamaño KB con ZIP.
