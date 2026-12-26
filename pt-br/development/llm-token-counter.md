---
title: "Contador de Tokens LLM e RAG"
description: "Estimador de tokens sem dependências com barras GPT/Claude/Gemini e prévia de blocos RAG."
url: "https://xingzuoshe.cn/pt-br/development/llm-token-counter/"
lang: "pt-BR"
category: "Ferramentas para desenvolvedores"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Contador de Tokens LLM e RAG

> Estimador de tokens sem dependências com barras GPT/Claude/Gemini e prévia de blocos RAG.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/development/llm-token-counter/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Cole seu prompt, texto ou código.
2. Compare o uso da janela de contexto.
3. Ajuste tamanho e sobreposição RAG.

## Downloads e limitações

Zero dependências externas (estimativa heurística).

## Janelas de contexto

| Modelo | Limite | Nota |
| --- | --- | --- |
| GPT-4o / o3 | 128K tokens | Estimativa heurística |
| Claude / Gemini | 200K / 1M tokens | Barra ao vivo |

## Perguntas frequentes

### É exato?

É uma aproximação rápida tipo BPE.

### Sobreposição RAG?

10%–20% do tamanho do bloco.

### Faz upload?

Não, tudo local.

## Ferramentas relacionadas

- [Detector de caracteres invisíveis](https://xingzuoshe.cn/pt-br/development/invisible-chars.md): Identifica e remove largura zero, BOM, NBSP e caracteres bidirecionais com normalização de aspas.
- [Comparador de Texto](https://xingzuoshe.cn/pt-br/development/text-diff.md): Compare dois blocos de texto ou código localmente em visualização lado a lado ou unificada e copie o patch Diff.
- [Prévia e exportação Markdown](https://xingzuoshe.cn/pt-br/development/markdown-preview.md): Edite Markdown ao vivo com proteção DOMPurify, exporte HTML/.md e imprima em PDF.
