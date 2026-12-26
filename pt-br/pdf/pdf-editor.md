---
title: "Anotar, preencher e tarjar PDF"
description: "Adicione texto, marca-texto, desenho livre, marcações e tarjas pretas/brancas em PDFs localmente, com opção de rasterização permanente e sem enviar arquivos."
url: "https://xingzuoshe.cn/pt-br/pdf/pdf-editor/"
lang: "pt-BR"
category: "Ferramentas de PDF"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Anotar, preencher e tarjar PDF

> Adicione texto, marca-texto, desenho livre, marcações e tarjas pretas/brancas em PDFs localmente, com opção de rasterização permanente e sem enviar arquivos.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/pdf/pdf-editor/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Arraste ou escolha um PDF de até 100 MB e navegue até a página desejada.
2. Escolha Texto, Destacar, Tarja preta, Tarja branca, Caneta, Certo (✓) ou X (✕) e anote sobre a página com desfazer e limpar por página.
3. Marque «Rasterizar páginas tarjadas» se precisar remover definitivamente o texto por baixo e clique em «Exportar PDF editado».

## Downloads e limitações

Carrega pdfjs-dist e pdf-lib sob demanda via jsDelivr; o arquivo nunca sai do navegador. O modo padrão sobrepõe PNG transparente; a rasterização torna a tarja irreversível. Remova senhas do PDF antes.

## Exportação padrão vs. tarja permanente rasterizada

| Modo de exportação | Como grava o PDF | Recomendado para |
| --- | --- | --- |
| Exportação padrão | Sobrepõe camadas PNG transparentes mantendo o texto original selecionável | Preencher formulários, anotações, destaques e vistos |
| Rasterizar páginas tarjadas | Converte páginas com tarja preta em imagem definitiva, removendo o texto por baixo | Ocultar CPF, telefones, contas bancárias e valores sigilosos |
| Desfazer e limpar por página | Histórico independente para cada página | Ajustar textos e tarjas com precisão antes de baixar |

## Perguntas frequentes

### Por que apenas desenhar uma caixa preta não protege um PDF?

Uma sobreposição simples deixa o texto original por baixo acessível via copiar/colar ou busca. Ativar «Rasterizar páginas tarjadas» elimina esse texto permanentemente.

### Meus arquivos PDF são enviados para algum servidor?

Nunca. Tanto pdfjs-dist quanto pdf-lib executam inteiramente na memória do seu navegador.

### Posso reorganizar parágrafos já existentes no PDF?

A ferramenta foca em preenchimento, anotações e tarjas rápidas: você pode cobrir texto antigo com Tarja branca e digitar por cima. Remova senhas de PDFs protegidos antes.

## Ferramentas relacionadas

- [Assinar e carimbar PDF](https://xingzuoshe.cn/pt-br/pdf/pdf-sign.md): Desenhe sua assinatura, envie carimbo PNG ou crie selo de texto localmente sem upload.
- [Marca d'água e paginação PDF](https://xingzuoshe.cn/pt-br/pdf/pdf-watermark.md): Adicione marcas d'água diagonais e números de página automáticos em PDFs localmente com prévia ao vivo.
- [Organizar páginas PDF](https://xingzuoshe.cn/pt-br/pdf/pdf-organizer.md): Gire, reordene, duplique ou exclua páginas de um PDF visualmente no navegador e exporte um novo arquivo.
