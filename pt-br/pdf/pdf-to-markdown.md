---
title: "PDF para Markdown"
description: "Reconheça texto e tabelas em um PDF, compare cada página com o Markdown e exporte as imagens detectadas."
url: "https://xingzuoshe.cn/pt-br/pdf/pdf-to-markdown/"
lang: "pt-BR"
category: "Ferramentas de PDF"
price: "Free"
privacy: "Browser-local, zero upload"
---

# PDF para Markdown

> Reconheça texto e tabelas em um PDF, compare cada página com o Markdown e exporte as imagens detectadas.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/pdf/pdf-to-markdown/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Escolha um PDF de até 100 MB e 50 páginas e visualize uma prévia do original.
2. Inicie a conversão. Navegue pelas páginas à medida que forem concluídas ou alternar entre o PDF e o Markdown no celular.
3. Revise a saída, copie uma página ou o documento completo, ou faça o download do Markdown com suas imagens em um arquivo ZIP.

## Downloads e limitações

As equações são ignoradas. As tabelas em Markdown não conseguem preservar células mescladas. Verifique colunas, layouts complexos e digitalizações de baixa resolução. Descriptografe PDFs protegidos antes de usá-los.

## Opções de exportação e componentes dos modelos

| Opção / Componente | Saída ou tamanho | Melhor para |
| --- | --- | --- |
| Copiar página / texto completo | Markdown puro copiado para a área de transferência | Colar rapidamente em notas, editores ou prompts de IA |
| Baixar Markdown (.md) | Arquivo Markdown único com títulos, parágrafos e tabelas | Salvar no Obsidian, Notion ou repositórios Git |
| Baixar Markdown + imagens (ZIP) | Arquivo .md com imagens PNG em caminhos relativos | Arquivamento offline completo de PDFs ilustrados |
| Modelos de layout e OCR | Docling Heron INT8 (~68,5 MB) + PP-OCRv6 (~31,2 MB) | Páginas gerais; TableFormer (~381,5 MB) só baixa se houver tabelas |

## Perguntas frequentes

### Funciona também em PDFs digitalizados (apenas imagens)?

Sim. Cada página passa por análise de layout e OCR, convertendo tanto PDFs digitais quanto digitalizações. Revise scans com baixa resolução lado a lado com o original.

### Por que fórmulas matemáticas somem ou células mescladas ficam planas?

Equações são ignoradas e tabelas Markdown padrão não suportam células mescladas. Para tabelas complexas, recorte a imagem e use «Imagem para Tabela» para exportar em Excel.

### Por que as imagens não aparecem depois de extrair o ZIP?

O arquivo .md referencia as imagens PNG por caminhos relativos. Extraia todo o ZIP preservando a estrutura de pastas em vez de mover apenas o arquivo .md.

### Posso converter PDFs protegidos por senha?

Não. Remova a senha do PDF no seu leitor habitual antes de carregá-lo aqui.

## Ferramentas relacionadas

- [Extrair texto de PDF](https://xingzuoshe.cn/pt-br/pdf/pdf-extract-text.md): Extraia texto selecionável de PDFs digitais sem IA, conte palavras e baixe TXT.
- [PDF para Imagens](https://xingzuoshe.cn/pt-br/pdf/pdf-to-images.md): Renderize páginas de PDF em imagens PNG, JPG ou WebP no navegador, escolha intervalos e baixe em ZIP.
- [Imagem para Tabela](https://xingzuoshe.cn/pt-br/images/image-to-table.md): Extraia uma tabela editável de uma imagem e exporte-a como Excel, Markdown, CSV ou JSON estruturado.
