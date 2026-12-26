---
title: "Extrator de metadados EXIF"
description: "Extraia metadados EXIF completos de fotos: câmera, lente, exposição, coordenadas GPS (decimal e GMS) e tags IPTC/XMP/ICC localmente com busca e exportação JSON/CSV."
url: "https://xingzuoshe.cn/pt-br/images/exif-viewer/"
lang: "pt-BR"
category: "Ferramentas de imagem"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Extrator de metadados EXIF

> Extraia metadados EXIF completos de fotos: câmera, lente, exposição, coordenadas GPS (decimal e GMS) e tags IPTC/XMP/ICC localmente com busca e exportação JSON/CSV.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/images/exif-viewer/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Arraste, selecione ou cole (Ctrl+V) até 30 fotos, ou clique em «Carregar foto de exemplo» para testar na hora.
2. Veja o resumo de câmera e exposição, coordenadas GPS com links de mapa e filtre ou pesquise toda a tabela de metadados.
3. Copie qualquer campo ou o resumo fotográfico, ou baixe em JSON ou CSV (individual ou resumo em lote).

## Downloads e limitações

Suporta JPG, HEIC/HEIF, TIFF, PNG, WebP e AVIF de até 50 MB cada. Carrega exifr sob demanda do jsDelivr sem enviar fotos ao servidor.

## Suporte a metadados por formato

| Formato | Blocos extraíveis | Observação |
| --- | --- | --- |
| JPEG / JPG | EXIF, GPS, IPTC, XMP, ICC, miniatura | Dados mais completos de câmeras e celulares |
| HEIC / HEIF | EXIF, GPS, XMP, ICC | Formato padrão de iPhone lido localmente |
| TIFF / PNG / WebP / AVIF | EXIF, IHDR, XMP, ICC | Capturas e redes sociais costumam remover EXIF |

## Perguntas frequentes

### Por que algumas fotos não mostram dados de câmera ou GPS?

Mensageiros, redes sociais e capturas de tela geralmente removem campos EXIF e GPS. Use o arquivo original da câmera ou celular.

### Minhas fotos ou coordenadas GPS são enviadas a algum servidor?

Não. Toda a leitura ocorre na memória do navegador via exifr, sem nenhum upload.

### Qual é a diferença para o limpador de EXIF?

O extrator foca em inspeção completa, busca e exportação JSON/CSV; já o limpador remove metadados privados sem perda em JPEG.

## Ferramentas relacionadas

- [Limpador de metadados EXIF](https://xingzuoshe.cn/pt-br/images/image-exif-cleaner.md): Veja informações de câmera, data e GPS e remova metadados EXIF localmente sem perda em JPEG.
- [Conversor de Formato de Imagem](https://xingzuoshe.cn/pt-br/images/image-format-converter.md): Converta fotos e gráficos para JPG, PNG ou WebP, ajuste a qualidade e visualize o resultado.
- [Compressor de imagens em lote](https://xingzuoshe.cn/pt-br/images/image-compressor.md): Comprima e redimensione várias imagens JPG, PNG, WebP ou HEIC localmente por qualidade, lado máximo ou KB com ZIP.
