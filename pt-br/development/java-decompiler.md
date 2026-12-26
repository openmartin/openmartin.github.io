---
title: "Descompilador Java"
description: "Descompile arquivos Java .class, JAR e WAR localmente no navegador com CFR e Vineflower, navegação por pacotes, destaque de sintaxe e exportação ZIP de todos os .java."
url: "https://xingzuoshe.cn/pt-br/development/java-decompiler/"
lang: "pt-BR"
category: "Ferramentas para desenvolvedores"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Descompilador Java

> Descompile arquivos Java .class, JAR e WAR localmente no navegador com CFR e Vineflower, navegação por pacotes, destaque de sintaxe e exportação ZIP de todos os .java.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/development/java-decompiler/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Arraste ou selecione um ou mais arquivos .class, JAR, WAR, EAR ou ZIP (até 200 MB no total), ou clique em Testar exemplo.
2. Navegue pelas classes agrupadas por pacote ou pesquise pelo nome e clique em qualquer classe para ver a versão Java e o código destacado.
3. Alterne entre CFR 0.152 e Vineflower 1.12 quando quiser, copie o código, baixe um único .java ou exporte todas as fontes em ZIP.

## Downloads e limitações

Carrega sob demanda o CFR (cerca de 3,1–6,4 MB) ou Vineflower (cerca de 3,8–4,3 MB) e fflate via jsDelivr, reaproveitando o cache do navegador depois. JARs aninhados em fat JARs/WARs não são extraídos automaticamente; bytecode ofuscado sem informações de depuração mantém nomes sintéticos.

## Comparação entre os motores de descompilação

| Motor | Pontos fortes | Indicado para |
| --- | --- | --- |
| CFR 0.152 | Ampla compatibilidade do Java 8 ao bytecode moderno e recuperação estável de fluxo complexo | Inspecionar JARs de terceiros e classes legadas ou de versões mistas |
| Vineflower 1.12 | Evolução moderna do Fernflower com saída mais próxima de código escrito à mão em records, switch e lambdas | Ler bytecode moderno de Java 17/21 com código mais limpo |

## Perguntas frequentes

### Os arquivos .class ou JAR são enviados para algum servidor?

Não. A extração, leitura de cabeçalhos e descompilação com CFR ou Vineflower acontecem totalmente no navegador via Web Worker local.

### Funciona com fat JARs do Spring Boot ou arquivos WAR?

Sim. As classes na raiz e em BOOT-INF/classes ou WEB-INF/classes são lidas automaticamente. JARs aninhados de dependências não são descompactados automaticamente para economizar memória.

### Por que classes internas (Outer$Inner.class) não aparecem separadas?

Quando a classe externa está presente, o descompilador mescla automaticamente as classes internas no código da classe externa. Se você enviar uma classe interna isolada, ela será exibida normalmente.

### E se uma classe falhar ou ficar difícil de ler?

Alterne no seletor superior entre CFR 0.152 e Vineflower 1.12, pois cada motor reconstrói a sintaxe e o fluxo de controle de forma diferente.

## Ferramentas relacionadas

- [Extrator e criador ZIP / TAR](https://xingzuoshe.cn/pt-br/office/archive-tool.md): Abra e extraia ZIP, TAR e TAR.GZ ou empacote arquivos em ZIP ou TAR localmente.
- [JSON para tipos de código](https://xingzuoshe.cn/pt-br/development/json-to-types.md): Converte JSON em TypeScript, Zod, JSON Schema, Go struct, Rust Serde, Python Pydantic e Java class sem dependências.
- [Comparador de Texto](https://xingzuoshe.cn/pt-br/development/text-diff.md): Compare dois blocos de texto ou código localmente em visualização lado a lado ou unificada e copie o patch Diff.
