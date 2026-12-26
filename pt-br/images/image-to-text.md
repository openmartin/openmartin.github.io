---
title: "Imagem para Texto"
description: "Extraia texto e números em chinês ou em inglês de uma imagem, revise o resultado e exporte em TXT ou JSON."
url: "https://xingzuoshe.cn/pt-br/images/image-to-text/"
lang: "pt-BR"
category: "Ferramentas de imagem"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Imagem para Texto

> Extraia texto e números em chinês ou em inglês de uma imagem, revise o resultado e exporte em TXT ou JSON.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/images/image-to-text/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Solte uma imagem e verifique sua orientação na prévia.
2. Clique em “Reconhecer texto” e aguarde o resultado.
3. Edite o texto e faça o download do TXT, ou exporte o JSON de reconhecimento original com as coordenadas das regiões.

## Downloads e limitações

Layouts complexos, escrita manuscrita e imagens desfocadas podem causar erros. A formatação do documento não é preservada.

## Formatos de exportação comparados

| Formato | Conteúdo | Melhor uso |
| --- | --- | --- |
| Texto puro (TXT) | Seu texto extraído já revisado e editado | Copiar texto de capturas, recibos, slides ou anotações |
| JSON de reconhecimento | Blocos brutos com coordenadas e confiança | Inspeção de desenvolvedores, mapeamento de regiões e pós-processamento |

## Perguntas frequentes

### Quais idiomas funcionam melhor? Reconhece escrita manual?

PP-OCRv6 small é otimizado para chinês, inglês e números impressos. Escrita à mão e imagens desfocadas podem gerar erros.

### O que acontece ao enviar uma foto com resolução muito alta?

Imagens acima de 40 megapixels são redimensionadas proporcionalmente no navegador antes do OCR para manter a estabilidade sem sair do dispositivo.

### O texto extraído mantém a diagramação em várias colunas?

Não. Esta ferramenta extrai texto simples sem formatação de página. Para documentos estruturados com tabelas, use «PDF para Markdown» ou «Imagem para Tabela».

## Ferramentas relacionadas

- [PDF para Markdown](https://xingzuoshe.cn/pt-br/pdf/pdf-to-markdown.md): Reconheça texto e tabelas em um PDF, compare cada página com o Markdown e exporte as imagens detectadas.
- [Imagem para Tabela](https://xingzuoshe.cn/pt-br/images/image-to-table.md): Extraia uma tabela editável de uma imagem e exporte-a como Excel, Markdown, CSV ou JSON estruturado.
- [Utilitários de texto em lote](https://xingzuoshe.cn/pt-br/office/text-utilities.md): Remova duplicatas, ordene, limpe linhas vazias, adicione prefixo/sufixo e converta caixa (camel/snake/kebab) localmente.
