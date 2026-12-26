---
title: "Números aleatórios, dados e cara ou coroa"
description: "Gere números aleatórios únicos ou ordenados, role dados de RPG (D4–D100) com modificadores e jogue de 1 a 100 moedas justas com Web Crypto localmente."
url: "https://xingzuoshe.cn/pt-br/office/random-generator/"
lang: "pt-BR"
category: "Escritório e arquivos"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Números aleatórios, dados e cara ou coroa

> Gere números aleatórios únicos ou ordenados, role dados de RPG (D4–D100) com modificadores e jogue de 1 a 100 moedas justas com Web Crypto localmente.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/office/random-generator/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Em «Números aleatórios», defina mínimo, máximo e quantidade, marque sem repetição ou ordenado e copie em um clique.
2. Em «Rolar dados», escolha D4–D100, quantidade e modificador para ver cada dado, soma total e histórico.
3. Em «Cara ou coroa», lance de 1 a 100 moedas por vez e acompanhe as estatísticas de cara e coroa.

## Downloads e limitações

Zero dependências externas; usa crypto.getRandomValues com amostragem por rejeição para eliminar viés de módulo.

## Três módulos aleatórios com Web Crypto

| Módulo | Opções | Garantia de justiça |
| --- | --- | --- |
| Números aleatórios | Qualquer intervalo inteiro, 1–1000 itens, únicos e ordenados | crypto.getRandomValues com amostragem por rejeição sem viés |
| Rolar dados | D4, D6, D8, D10, D12, D20, D100, 1–50 dados e modificador | Sorteio criptográfico independente por dado + histórico |
| Cara ou coroa | 1 a 100 moedas de uma vez com estatística ao vivo | Distribuição justa 50/50 para sorteios e aulas |

## Perguntas frequentes

### Por que usar Web Crypto em vez de Math.random()?

crypto.getRandomValues() usa a fonte criptográfica do sistema e, combinado à amostragem por rejeição, elimina viés de módulo.

### Quantos números únicos posso gerar?

No máximo (máximo − mínimo + 1). Se pedir mais que o tamanho do intervalo, o aviso aparece imediatamente.

### Como rolar notações de RPG como 2d20+5?

Na aba «Rolar dados», selecione D20, quantidade 2 e modificador +5 para ver cada dado, a soma bruta e o total final.

## Ferramentas relacionadas

- [Roleta aleatória e grupos](https://xingzuoshe.cn/pt-br/office/random-picker.md): Roleta de sorteio e divisão de times justa com crypto.getRandomValues.
- [Gerador de senhas fortes](https://xingzuoshe.cn/pt-br/development/password-uuid.md): Gere senhas criptográficas em lote com controle de tamanho, filtro de caracteres ambíguos e medidor de entropia.
- [Gerador UUID e NanoID](https://xingzuoshe.cn/pt-br/development/uuid-generator.md): Gere lotes de UUID v4, UUID v7 (RFC 9562) e NanoID via Web Crypto com maiúsculas, sem hífens e exportação .txt.
