---
title: "Juntar arquivos de áudio"
description: "Concatene várias faixas MP3, M4A, WAV, OGG ou FLAC em ordem usando FFmpeg WASM local e controle de volume."
url: "https://xingzuoshe.cn/pt-br/audio/audio-merge/"
lang: "pt-BR"
category: "Ferramentas de áudio"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Juntar arquivos de áudio

> Concatene várias faixas MP3, M4A, WAV, OGG ou FLAC em ordem usando FFmpeg WASM local e controle de volume.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/audio/audio-merge/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Adicione de 2 a 20 faixas e ajuste a ordem.
2. Escolha formato, taxa de bits e volume.
3. Clique em Juntar, ouça e baixe.

## Downloads e limitações

Reutiliza o motor FFmpeg WASM (~32 MB em cache).

## Formatos de saída

| Formato | Qualidade | Tamanho |
| --- | --- | --- |
| MP3 | Compatibilidade ampla | Menor |
| WAV | PCM sem perda | Maior |

## Perguntas frequentes

### Taxas diferentes funcionam?

Sim, normalizadas para 44,1 kHz estéreo.

### Quantas faixas?

Até 20 arquivos por vez.

### Envia para servidor?

Não, tudo ocorre no Web Worker local.

## Ferramentas relacionadas

- [Conversor e cortador de áudio](https://xingzuoshe.cn/pt-br/audio/audio-converter.md): Converta MP3, M4A, WAV, OGG ou FLAC localmente com forma de onda, corte e ajuste de volume.
- [Gravador de voz local](https://xingzuoshe.cn/pt-br/audio/voice-recorder.md): Grave pelo microfone no navegador com pausa e exporte WAV sem perda ou WebM sem enviar nada.
- [Vídeo para Áudio](https://xingzuoshe.cn/pt-br/video/video-to-audio.md): Extraia faixas de áudio MP3, M4A ou WAV localmente, incluindo WAV mono de 16 kHz pronto para transcrição.
