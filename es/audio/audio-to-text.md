---
title: "Transcribir audio"
description: "Transcribe grabaciones en chino o inglés, revisa cada fragmento y descarga el texto o los subtítulos."
url: "https://xingzuoshe.cn/es/audio/audio-to-text/"
lang: "es"
category: "Audio"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Transcribir audio

> Transcribe grabaciones en chino o inglés, revisa cada fragmento y descarga el texto o los subtítulos.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/audio/audio-to-text/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Selecciona o arrastra una grabación de hasta 100 MB y 30 minutos.
2. Elige el idioma de la grabación y el modelo Whisper e inicia la transcripción.
3. Pulsa una marca de tiempo para escuchar ese fragmento, corrige el texto y expórtalo a TXT o SRT.

## Descargas y limitaciones

Whisper base ocupa unos 80 MB y Whisper small unos 252 MB. El ruido, los dialectos y los silencios pueden causar errores. La herramienta no distingue entre hablantes.

## Modelos Whisper y formatos de salida

| Opción | Tamaño / formato | Uso recomendado |
| --- | --- | --- |
| Estándar · Whisper base | Modelo ~80 MB; descarga y transcripción más rápidas | Grabaciones claras con una voz y poco ruido |
| Alta precisión · Whisper small | Modelo ~252 MB; mayor precisión en inglés y chino | Habla rápida, términos técnicos o ruido ambiental leve |
| Texto plano (TXT) | Transcripción corregida por bloques | Actas, entrevistas y resúmenes |
| Subtítulos (SRT) | Subtítulos con marcas de tiempo | Importar en Premiere, DaVinci Resolve, CapCut o YouTube |

## Preguntas frecuentes

### ¿Por qué MP3 o M4A descargan un componente extra frente a WAV?

Los WAV PCM mono a 16 kHz se leen directamente con el runtime de ~23 MB. Otros formatos como MP3, M4A u OGG cargan un decodificador adicional de ~32 MB que el navegador guarda en caché.

### ¿La herramienta identifica quién habla en cada momento?

No. No distingue entre hablantes distintos y las voces superpuestas o el ruido fuerte pueden causar errores. Pulsa cualquier marca de tiempo para escuchar y corregir el texto.

### ¿Cuál es el límite de tamaño y duración?

Hasta 100 MB y 30 minutos por grabación en WAV, MP3, M4A u OGG. Divide reuniones largas en fragmentos antes de transcribir.

## Herramientas relacionadas

- [Extraer audio de un vídeo](https://xingzuoshe.cn/es/video/video-to-audio.md): Extrae pistas de audio MP3, M4A o WAV localmente, incluyendo WAV mono a 16 kHz listo para transcribir.
- [Leer texto chino en voz alta](https://xingzuoshe.cn/es/audio/chinese-text-to-speech.md): Convierte texto chino en voz en mandarín, escucha el resultado y descarga el archivo WAV.
- [Convertir y sincronizar subtítulos](https://xingzuoshe.cn/es/video/subtitle-converter.md): Convierte SRT, WebVTT y TXT en local, desplaza marcas de tiempo y fusiona subtítulos bilingües.
