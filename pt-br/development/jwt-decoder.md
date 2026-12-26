---
title: "Decodificador JWT"
description: "Inspecione tokens JWT localmente com segmentos coloridos, JSON de Header/Payload e badges de expiração (iat/nbf/exp)."
url: "https://xingzuoshe.cn/pt-br/development/jwt-decoder/"
lang: "pt-BR"
category: "Ferramentas para desenvolvedores"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Decodificador JWT

> Inspecione tokens JWT localmente com segmentos coloridos, JSON de Header/Payload e badges de expiração (iat/nbf/exp).

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/development/jwt-decoder/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Cole o token JWT ou carregue o exemplo.
2. Veja segmentos coloridos e validade do token.
3. Copie Header ou Payload formatados.

## Downloads e limitações

Zero dependências externas; sem verificação de assinatura.

## Estrutura em três partes do JWT

| Segmento | Cor | Conteúdo |
| --- | --- | --- |
| Header | Âmbar | Algoritmo alg e tipo typ |
| Payload | Verde | Claims e iat/nbf/exp |
| Signature | Cinza | Assinatura do servidor |

## Perguntas frequentes

### É seguro inspecionar JWTs reais?

Sim, tudo decodifica localmente sem tráfego de rede.

### Verifica a assinatura criptográfica?

Não, apenas decodifica localmente sem pedir chaves.

### Mostra se o token expirou?

Sim, exibe data legível e selo de expirado/válido.

## Ferramentas relacionadas

- [Codificador Base64 e Data URI](https://xingzuoshe.cn/pt-br/development/encode-hash.md): Codifique e decodifique texto UTF-8 em Base64 / URL-Safe e converta arquivos locais para Data URI sem dependências.
- [Gerador SHA e checksum de arquivos](https://xingzuoshe.cn/pt-br/development/hash-generator.md): Calcula SHA-256, SHA-512, SHA-384 e SHA-1 simultaneamente para texto ou arquivos locais com comparação de hash esperado.
- [Timestamp Unix e cálculo de datas](https://xingzuoshe.cn/pt-br/development/timestamp-cron.md): Relógio Unix ao vivo, conversor multi-fuso/ISO 8601 e calculadora de semana ISO e dias úteis sem dependências.
