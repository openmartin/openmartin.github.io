---
title: "HEVC para MP4"
description: "Converta vídeo H.265 em MP4 H.264, mais amplamente reproduzível, no seu navegador."
url: "https://xingzuoshe.cn/pt-br/video/hevc-to-mp4/"
lang: "pt-BR"
category: "Ferramentas de vídeo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# HEVC para MP4

> Converta vídeo H.265 em MP4 H.264, mais amplamente reproduzível, no seu navegador.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/video/hevc-to-mp4/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Escolha um vídeo MP4, MOV, MKV ou HEVC de até 200 MB.
2. Selecione as dimensões de saída e inicie a conversão.
3. Visualize o vídeo convertido e baixe o MP4.

## Downloads e limitações

A primeira conversão baixa cerca de 32 MB do software FFmpeg. Apenas as primeiras faixas de vídeo e áudio são mantidas. A transcodificação no navegador é mais adequada para clipes curtos.

## Dimensões de saída e opções de conversão

| Configuração / Detalhe | Especificação de saída | Melhor para |
| --- | --- | --- |
| Manter dimensões originais | Resolução original · MP4 H.264 + AAC | Clipes curtos quando você precisa da resolução nativa completa |
| Lado maior máx. 1.920 px | Reduz vídeos 4K para no máximo 1080p | Conversão bem mais rápida no navegador e arquivos menores para envio |
| Motor FFmpeg | Download único de ~32 MB (sem modelo de IA) | Armazenado em cache no navegador sem enviar seu vídeo à internet |

## Perguntas frequentes

### Por que vídeos HEVC do iPhone tocam só o áudio no Windows?

Muitos celulares gravam em HEVC (H.265), mas players antigos ou PCs Windows sem o codec HEVC não exibem o vídeo. Converter para MP4 H.264 / AAC resolve a compatibilidade.

### Por que a conversão no navegador é mais lenta que em programas desktop?

O FFmpeg WebAssembly executa na sua CPU local para garantir que o vídeo não seja enviado a servidores. É ideal para clipes curtos de até 200 MB — use 1.920 px em vídeos 4K.

### Várias faixas de áudio ou legendas embutidas são preservadas?

Não. Para máxima compatibilidade, apenas a primeira faixa de vídeo e a primeira de áudio são mantidas.

## Ferramentas relacionadas

- [Compressor e cortador de vídeo](https://xingzuoshe.cn/pt-br/video/video-compressor.md): Corte e comprima vídeos curtos para MP4 H.264 localmente por largura máxima, CRF e sem som.
- [Vídeo para Áudio](https://xingzuoshe.cn/pt-br/video/video-to-audio.md): Extraia faixas de áudio MP3, M4A ou WAV localmente, incluindo WAV mono de 16 kHz pronto para transcrição.
- [Girar, espelhar e velocidade](https://xingzuoshe.cn/pt-br/video/video-transform.md): Corrija vídeos de lado (90°/180°/270°), espelhe e ajuste velocidade (0,5×–2×) localmente.
