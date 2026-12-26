---
title: "Imagem para Tabela"
description: "Extraia uma tabela editável de uma imagem e exporte-a como Excel, Markdown, CSV ou JSON estruturado."
url: "https://xingzuoshe.cn/pt-br/images/image-to-table/"
lang: "pt-BR"
category: "Ferramentas de imagem"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Imagem para Tabela

> Extraia uma tabela editável de uma imagem e exporte-a como Excel, Markdown, CSV ou JSON estruturado.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/images/image-to-table/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Corte a imagem para obter uma tabela completa e na posição vertical, e faça o upload dela.
2. Escolha o modo Rápido ou Preciso, revise a estimativa de download e inicie o reconhecimento.
3. Verifique as células mescladas em relação à imagem, edite o texto e exporte sua tabela.

## Downloads e limitações

Os modelos e dicionários totalizam cerca de 39,0 MB no modo Rápido ou 412,7 MB no modo Preciso, além dos componentes de tempo de execução. O Excel preserva as células mescladas. No Markdown e no CSV, o texto é colocado na célula superior esquerda. Revise layouts complexos e escrita manuscrita.

## Modos de reconhecimento e formatos de exportação

| Modo / Formato | Tamanho ou estrutura | Quando escolher |
| --- | --- | --- |
| Modo Rápido (SLANet+) | Modelos e dicionários ~39,0 MB; download mais rápido | Capturas nítidas e tabelas simples com bordas |
| Modo Preciso (TableFormer) | Modelos e dicionários ~412,7 MB; maior precisão estrutural | Cabeçalhos multinível, células mescladas ou tabelas sem bordas |
| Excel (.xlsx) | Preserva células mescladas (~0,94 MB no primeiro download) | Planilhas financeiras, notas e cálculos |
| Markdown / CSV / JSON | MD/CSV gravam texto no topo esquerdo; JSON mantém mesclagens | Documentação, scripts e pipelines de dados |

## Perguntas frequentes

### Como obter a melhor precisão ao extrair tabelas?

Recorte a imagem para conter apenas uma tabela completa e reta. Para cabeçalhos complexos ou tabelas sem grade, selecione o modo Preciso.

### Qual a diferença entre Excel, Markdown e CSV com células mescladas?

Excel (.xlsx) mantém todas as mesclagens de linhas e colunas. Markdown (primeira linha como cabeçalho) e CSV colocam o texto mesclado na célula superior esquerda.

### Posso corrigir erros de OCR ou mesclagens antes de baixar?

Sim. Dê um duplo clique em qualquer célula ou use a barra superior para editar texto, mesclar, dividir e desfazer alterações antes de exportar.

## Ferramentas relacionadas

- [Visualizador Excel / CSV](https://xingzuoshe.cn/pt-br/office/spreadsheet-tool.md): Abra .xlsx, .csv e .tsv localmente, filtre linhas e exporte CSV, JSON ou XLSX.
- [Imagem para Texto](https://xingzuoshe.cn/pt-br/images/image-to-text.md): Extraia texto e números em chinês ou em inglês de uma imagem, revise o resultado e exporte em TXT ou JSON.
- [PDF para Markdown](https://xingzuoshe.cn/pt-br/pdf/pdf-to-markdown.md): Reconheça texto e tabelas em um PDF, compare cada página com o Markdown e exporte as imagens detectadas.
