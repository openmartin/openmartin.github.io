---
title: "Compressor e cortador de vídeo"
description: "Corte e comprima vídeos curtos para MP4 H.264 localmente por largura máxima, CRF e sem som."
url: "https://xingzuoshe.cn/pt-br/video/video-compressor/"
lang: "pt-BR"
category: "Ferramentas de vídeo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Compressor e cortador de vídeo

> Corte e comprima vídeos curtos para MP4 H.264 localmente por largura máxima, CRF e sem som.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/video/video-compressor/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Escolha um vídeo até 200 MB.
2. Defina largura, qualidade e corte.
3. Comprima e baixe o MP4.

## Downloads e limitações

FFmpeg single-thread local, ideal para vídeos curtos.

## Níveis de qualidade

| Nível | CRF | Resultado |
| --- | --- | --- |
| Alta | 23 | Próximo do original |
| Equilibrado | 28 | Ótima redução |
| Menor | 32 | Ideal para chat |

## Perguntas frequentes

### Como comprimir um vídeo para menos de 20 MB para WhatsApp ou Discord?

Reduza a largura máxima (ex.: 720p ou 480p), escolha um nível CRF mais alto, corte trechos desnecessários ou remova o áudio se não precisar e exporte em H.264 MP4.

### Por que comprimir vídeo no navegador é mais lento do que em apps desktop?

Para proteger sua privacidade sem upload, o FFmpeg WebAssembly roda em thread única na memória do navegador, funcionando melhor em vídeos curtos.

### Qual formato de saída o compressor de vídeo gera?

Todos os vídeos comprimidos são exportados em H.264 MP4 de alta compatibilidade para celulares, navegadores e mensageiros.

## Ferramentas relacionadas

- [HEVC para MP4](https://xingzuoshe.cn/pt-br/video/hevc-to-mp4.md): Converta vídeo H.265 em MP4 H.264, mais amplamente reproduzível, no seu navegador.
- [Girar, espelhar e velocidade](https://xingzuoshe.cn/pt-br/video/video-transform.md): Corrija vídeos de lado (90°/180°/270°), espelhe e ajuste velocidade (0,5×–2×) localmente.
- [Vídeo para GIF](https://xingzuoshe.cn/pt-br/video/video-to-gif.md): Transforme clipes curtos em GIFs nítidos e leves localmente com paleta otimizada do FFmpeg.
