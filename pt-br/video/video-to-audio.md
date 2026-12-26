---
title: "Vídeo para Áudio"
description: "Extraia faixas de áudio MP3, M4A ou WAV localmente, incluindo WAV mono de 16 kHz pronto para transcrição."
url: "https://xingzuoshe.cn/pt-br/video/video-to-audio/"
lang: "pt-BR"
category: "Ferramentas de vídeo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Vídeo para Áudio

> Extraia faixas de áudio MP3, M4A ou WAV localmente, incluindo WAV mono de 16 kHz pronto para transcrição.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/video/video-to-audio/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Arraste ou escolha um vídeo MP4, MOV, MKV, WebM ou HEVC de até 200 MB.
2. Escolha o formato de saída (MP3, M4A, WAV estéreo ou WAV mono de 16 kHz).
3. Clique em extrair áudio, ouça a prévia e faça o download.

## Downloads e limitações

O primeiro uso baixa cerca de 32 MB do FFmpeg (compartilhado com HEVC para MP4). Apenas a primeira faixa de áudio é extraída.

## Formatos de áudio comparados

| Formato | Codec e especificações | Melhor uso |
| --- | --- | --- |
| MP3 | libmp3lame · 192 kbps estéreo | Reprodução universal e compartilhamento |
| M4A | AAC · 192 kbps (faststart) | Áudio compacto para web e Apple |
| WAV (padrão) | PCM 16-bit · 44,1 kHz estéreo sem perda | Edição e arquivamento |
| WAV (16 kHz mono) | PCM 16-bit · 16 kHz mono | Pronto para Áudio para Texto sem decodificador extra |

## Perguntas frequentes

### Por que extrair áudio é mais rápido que converter HEVC para MP4?

A opção -vn ignora a recodificação de vídeo e processa apenas a primeira faixa de áudio.

### Como transcrever a fala de um vídeo?

Escolha WAV · 16 kHz mono e abra o arquivo em Áudio para Texto pelo link no resultado.

### O que ocorre se o vídeo não tiver áudio?

A ferramenta detecta a ausência de faixa de áudio e exibe um aviso claro.

## Ferramentas relacionadas

- [Áudio para Texto](https://xingzuoshe.cn/pt-br/audio/audio-to-text.md): Transcreva gravações em inglês ou em chinês, revise os segmentos com marcação de tempo e exporte o texto ou as legendas.
- [Conversor e cortador de áudio](https://xingzuoshe.cn/pt-br/audio/audio-converter.md): Converta MP3, M4A, WAV, OGG ou FLAC localmente com forma de onda, corte e ajuste de volume.
- [HEVC para MP4](https://xingzuoshe.cn/pt-br/video/hevc-to-mp4.md): Converta vídeo H.265 em MP4 H.264, mais amplamente reproduzível, no seu navegador.
