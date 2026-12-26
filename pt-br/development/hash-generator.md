---
title: "Gerador SHA e checksum de arquivos"
description: "Calcula SHA-256, SHA-512, SHA-384 e SHA-1 simultaneamente para texto ou arquivos locais com comparação de hash esperado."
url: "https://xingzuoshe.cn/pt-br/development/hash-generator/"
lang: "pt-BR"
category: "Ferramentas para desenvolvedores"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Gerador SHA e checksum de arquivos

> Calcula SHA-256, SHA-512, SHA-384 e SHA-1 simultaneamente para texto ou arquivos locais com comparação de hash esperado.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/development/hash-generator/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Digite texto ou arraste um arquivo para gerar os 4 hashes SHA.
2. Ative maiúsculas se precisar e copie.
3. Cole o hash esperado abaixo para verificar correspondência.

## Downloads e limitações

Zero dependências externas via Web Crypto API.

## Algoritmos SHA comparados

| Algoritmo | Tamanho hex | Uso |
| --- | --- | --- |
| SHA-256 | 64 chars | Checksum padrão |
| SHA-512 / SHA-384 | 128 / 96 | Alta integridade |
| SHA-1 | 40 | Legado apenas |

## Perguntas frequentes

### Os arquivos são enviados?

Não, tudo é calculado localmente via Web Crypto.

### Como conferir um checksum?

Cole o valor esperado abaixo para destacar o algoritmo correspondente.

### Suporta maiúsculas?

Sim, marque Maiúsculas no topo.

## Ferramentas relacionadas

- [Codificador Base64 e Data URI](https://xingzuoshe.cn/pt-br/development/encode-hash.md): Codifique e decodifique texto UTF-8 em Base64 / URL-Safe e converta arquivos locais para Data URI sem dependências.
- [Gerador de senhas fortes](https://xingzuoshe.cn/pt-br/development/password-uuid.md): Gere senhas criptográficas em lote com controle de tamanho, filtro de caracteres ambíguos e medidor de entropia.
- [Decodificador JWT](https://xingzuoshe.cn/pt-br/development/jwt-decoder.md): Inspecione tokens JWT localmente com segmentos coloridos, JSON de Header/Payload e badges de expiração (iat/nbf/exp).
