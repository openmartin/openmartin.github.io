---
title: "Detector de caracteres invisíveis"
description: "Identifica e remove largura zero, BOM, NBSP e caracteres bidirecionais com normalização de aspas."
url: "https://xingzuoshe.cn/pt-br/development/invisible-chars/"
lang: "pt-BR"
category: "Ferramentas para desenvolvedores"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Detector de caracteres invisíveis

> Identifica e remove largura zero, BOM, NBSP e caracteres bidirecionais com normalização de aspas.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/development/invisible-chars/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Cole o texto ou carregue o exemplo.
2. Veja os códigos Unicode destacados.
3. Limpe ou copie o texto.

## Downloads e limitações

Zero dependências externas.

## Caracteres comuns

| Código | Nome | Impacto |
| --- | --- | --- |
| U+200B / U+FEFF | ZWSP / BOM | Quebra comparações e parsers |
| U+00A0 / U+202E | NBSP / RLO | Falhas visuais |

## Perguntas frequentes

### Código colado falhou?

Comum por ZWSP, BOM ou aspas curvas.

### Seguro para emojis?

Sim, remove apenas controles.

### Offline?

Sim, zero dependências.

## Ferramentas relacionadas

- [Comparador de Texto](https://xingzuoshe.cn/pt-br/development/text-diff.md): Compare dois blocos de texto ou código localmente em visualização lado a lado ou unificada e copie o patch Diff.
- [Testador de Regex](https://xingzuoshe.cn/pt-br/development/regex-tester.md): Teste expressões regulares localmente com destaque, grupos, substituição e modelos prontos.
- [Utilitários de texto em lote](https://xingzuoshe.cn/pt-br/office/text-utilities.md): Remova duplicatas, ordene, limpe linhas vazias, adicione prefixo/sufixo e converta caixa (camel/snake/kebab) localmente.
