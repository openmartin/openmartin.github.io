---
title: "Extraer audio de un vídeo"
description: "Extrae pistas de audio MP3, M4A o WAV localmente, incluyendo WAV mono a 16 kHz listo para transcribir."
url: "https://xingzuoshe.cn/es/video/video-to-audio/"
lang: "es"
category: "Vídeo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Extraer audio de un vídeo

> Extrae pistas de audio MP3, M4A o WAV localmente, incluyendo WAV mono a 16 kHz listo para transcribir.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/video/video-to-audio/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Arrastra o selecciona un vídeo MP4, MOV, MKV, WebM o HEVC de hasta 200 MB.
2. Elige el formato de salida (MP3, M4A, WAV estéreo o WAV mono a 16 kHz).
3. Pulsa «Extraer audio», escucha el resultado y descárgalo o pásalo a Transcribir audio.

## Descargas y limitaciones

El primer uso descarga unos 32 MB de FFmpeg (compartidos con Convertir HEVC a MP4). Solo se extrae la primera pista de audio; los vídeos sin audio no se pueden exportar.

## Formatos de audio de salida

| Formato | Códec y especificaciones | Uso recomendado |
| --- | --- | --- |
| MP3 | libmp3lame · 192 kbps estéreo | Reproducción universal y envío sencillo |
| M4A | AAC · 192 kbps (faststart) | Audio nítido y compacto para web y Apple |
| WAV (estándar) | PCM 16 bits · 44,1 kHz estéreo sin pérdida | Edición de audio y archivo |
| WAV (16 kHz mono) | PCM 16 bits · 16 kHz mono | Ideal para importar en Transcribir audio sin decodificador extra |

## Preguntas frecuentes

### ¿Por qué es mucho más rápido que convertir HEVC a MP4?

Usa -vn para omitir la recodificación del vídeo y procesa únicamente la primera pista de audio.

### ¿Cómo transcribir el audio de un vídeo?

Elige WAV · 16 kHz mono, descarga el archivo y ábrelo en Transcribir audio desde el enlace del resultado.

### ¿Qué ocurre si el vídeo no tiene pista de audio?

La herramienta detecta la ausencia de audio y muestra un aviso claro sin generar archivos vacíos.

## Herramientas relacionadas

- [Transcribir audio](https://xingzuoshe.cn/es/audio/audio-to-text.md): Transcribe grabaciones en chino o inglés, revisa cada fragmento y descarga el texto o los subtítulos.
- [Convertir y recortar audio](https://xingzuoshe.cn/es/audio/audio-converter.md): Convierte MP3, M4A, WAV, OGG o FLAC en local con onda visual, recorte de inicio/fin y ganancia de volumen.
- [Convertir HEVC a MP4](https://xingzuoshe.cn/es/video/hevc-to-mp4.md): Convierte vídeo H.265 a un MP4 con vídeo H.264 para reproducirlo en más dispositivos.
