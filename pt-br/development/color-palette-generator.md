---
title: "Seletor de cores e gerador de paletas"
description: "Converta HEX, RGB, HSL, OKLCH e CMYK ao vivo, gere 5 harmonias e escalas Tailwind 50–950 com selos de contraste WCAG e copie CSS, Tailwind ou JSON."
url: "https://xingzuoshe.cn/pt-br/development/color-palette-generator/"
lang: "pt-BR"
category: "Ferramentas para desenvolvedores"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Seletor de cores e gerador de paletas

> Converta HEX, RGB, HSL, OKLCH e CMYK ao vivo, gere 5 harmonias e escalas Tailwind 50–950 com selos de contraste WCAG e copie CSS, Tailwind ou JSON.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/development/color-palette-generator/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Escolha uma cor base pelo seletor, campo de código, conta-gotas ou «Cor aleatória» e veja HEX, RGB, HSL, OKLCH e CMYK sincronizados.
2. Explore harmonias complementar, análoga, triádica, complementar dividida e monocromática clicando nas amostras para copiar HEX.
3. Confira a escala 50–950 com contraste WCAG para texto claro/escuro e copie variáveis CSS :root, config Tailwind ou JSON.

## Downloads e limitações

Zero dependências externas; cálculos locais. O conta-gotas de tela (EyeDropper API) é suportado principalmente em navegadores Chromium no desktop.

## Espaços de cor, harmonias e exportação

| Recurso | O que gera | Aplicação |
| --- | --- | --- |
| 5 formatos de cor | HEX, RGB, HSL, OKLCH e CMYK sincronizados | CSS moderno, OKLCH perceptivo e referência gráfica |
| 5 harmonias | Complementar, análoga, triádica, dividida e monocromática | Criar paletas de marca e destaques coerentes |
| Escala Tailwind 50–950 | 11 tons com contraste WCAG para texto branco e preto | Design systems acessíveis e estados hover |
| Exportação rápida | Variáveis CSS :root, config Tailwind ou JSON | Copiar e colar direto no código |

## Perguntas frequentes

### Por que incluir OKLCH além de HEX e HSL?

OKLCH é perceptualmente uniforme: cores com a mesma luminosidade L têm brilho visual consistente, gerando escalas de interface muito mais equilibradas que HSL.

### O que indicam os índices de contraste na escala 50–950?

Calculam a razão WCAG 2.1 contra texto branco e preto para identificar de imediato a legibilidade AA (≥4,5:1).

### Por que o conta-gotas de tela não aparece em todos os navegadores?

Ele usa a EyeDropper API, disponível principalmente em navegadores Chromium no desktop (Chrome, Edge). O seletor manual funciona em qualquer navegador.

## Ferramentas relacionadas

- [Contraste de cores WCAG](https://xingzuoshe.cn/pt-br/development/color-contrast.md): Verifique contraste WCAG 2.1 AA/AAA com prévia ao vivo e conversão HEX/RGB/HSL/OKLCH.
- [Seletor de cores e paleta](https://xingzuoshe.cn/pt-br/images/image-color-picker.md): Extraia paletas dominantes e capture pixels localmente: HEX, RGB, HSL, OKLCH, variáveis CSS e conta-gotas.
- [Gerador CSS: Gradiente, Sombra e Vidro](https://xingzuoshe.cn/pt-br/development/css-generator.md): Gere gradientes lineares/radiais, box-shadow e efeito glassmorphism com prévia ao vivo.
