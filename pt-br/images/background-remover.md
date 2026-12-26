---
title: "Removedor de Fundo de Imagem"
description: "Isole um sujeito com o BiRefNet Lite 512 e salve um PNG transparente nas dimensões originais."
url: "https://xingzuoshe.cn/pt-br/images/background-remover/"
lang: "pt-BR"
category: "Ferramentas de imagem"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Removedor de Fundo de Imagem

> Isole um sujeito com o BiRefNet Lite 512 e salve um PNG transparente nas dimensões originais.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/images/background-remover/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Selecione uma imagem JPG, PNG ou WebP.
2. Selecione Remover fundo. A ferramenta usa WebGPU e float16 onde suportado; caso contrário, recorre à CPU.
3. Compare as bordas do sujeito com as da imagem original e, em seguida, faça o download do PNG transparente.

## Downloads e limitações

Os pesos Float16 têm cerca de 98,5 MB, e os pesos Float32 têm cerca de 191,9 MB. É necessária uma conexão com o ModelScope na primeira utilização. O modelo com resolução de 512 pode não capturar fios de cabelo finos e bordas translúcidas.

## Backends de execução local

| Motor | Tamanho do modelo | Compatibilidade e velocidade |
| --- | --- | --- |
| WebGPU + Float16 (automático) | Cerca de 98,5 MB | Navegadores modernos com WebGPU e float16; mais rápido e menor download |
| CPU + Float32 (alternativa) | Cerca de 191,9 MB | Compatível quando WebGPU não está disponível; mais lento em imagens grandes |

## Perguntas frequentes

### Remover o fundo reduz a resolução da minha imagem?

Não. Embora o BiRefNet Lite gere a máscara em resolução 512, o PNG transparente baixado mantém exatamente a largura e altura originais.

### Por que fios de cabelo finos ou vidro podem exigir retoques?

A resolução 512 funciona muito bem para produtos e retratos definidos, mas fios muito finos ou bordas translúcidas podem manter pequenos resíduos.

### Minhas fotos são enviadas a algum servidor?

Não. Apenas os pesos do modelo baixam do ModelScope no primeiro uso; o recorte e a exportação em PNG acontecem localmente (JPG, PNG ou WebP até 50 MB).

## Ferramentas relacionadas

- [Cortar imagem](https://xingzuoshe.cn/pt-br/images/image-crop-merge.md): Recorte fotos localmente em proporção livre, formatos padrão ou foto 3×4/documento com rotação e espelho.
- [Filtros e ajustes de imagem](https://xingzuoshe.cn/pt-br/images/image-filters.md): Ajuste brilho, contraste, saturação, matiz, sépia, escala de cinza, inversão, desfoque e cantos arredondados.
- [Compressor de imagens em lote](https://xingzuoshe.cn/pt-br/images/image-compressor.md): Comprima e redimensione várias imagens JPG, PNG, WebP ou HEIC localmente por qualidade, lado máximo ou KB com ZIP.
