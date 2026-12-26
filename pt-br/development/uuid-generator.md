---
title: "Gerador UUID e NanoID"
description: "Gere lotes de UUID v4, UUID v7 (RFC 9562) e NanoID via Web Crypto com maiúsculas, sem hífens e exportação .txt."
url: "https://xingzuoshe.cn/pt-br/development/uuid-generator/"
lang: "pt-BR"
category: "Ferramentas para desenvolvedores"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Gerador UUID e NanoID

> Gere lotes de UUID v4, UUID v7 (RFC 9562) e NanoID via Web Crypto com maiúsculas, sem hífens e exportação .txt.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/development/uuid-generator/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Escolha UUID v4, UUID v7 ou NanoID.
2. Defina quantidade (1–50) e opções.
3. Copie ou baixe em .txt.

## Downloads e limitações

Zero dependências externas com crypto.getRandomValues.

## UUID v4 vs UUID v7 vs NanoID

| Formato | Características | Ideal para |
| --- | --- | --- |
| UUID v4 | 122 bits aleatórios | IDs distribuídos |
| UUID v7 (RFC 9562) | Timestamp + aleatório | Chaves primárias ordenáveis |
| NanoID | 21 chars URL-safe | Links curtos |

## Perguntas frequentes

### Por que usar UUID v7?

É ordenável por tempo e otimiza índices em bancos de dados.

### Usa aleatoriedade criptográfica?

Sim, via crypto.getRandomValues.

### Posso remover hífens ou baixar .txt?

Sim, direto na barra de opções.

## Ferramentas relacionadas

- [Gerador de senhas fortes](https://xingzuoshe.cn/pt-br/development/password-uuid.md): Gere senhas criptográficas em lote com controle de tamanho, filtro de caracteres ambíguos e medidor de entropia.
- [Codificador Base64 e Data URI](https://xingzuoshe.cn/pt-br/development/encode-hash.md): Codifique e decodifique texto UTF-8 em Base64 / URL-Safe e converta arquivos locais para Data URI sem dependências.
- [Gerador SHA e checksum de arquivos](https://xingzuoshe.cn/pt-br/development/hash-generator.md): Calcula SHA-256, SHA-512, SHA-384 e SHA-1 simultaneamente para texto ou arquivos locais com comparação de hash esperado.
