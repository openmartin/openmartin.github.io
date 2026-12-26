---
title: "Codificador URL e parser de Query"
description: "Codifique e decodifique URLs em tempo real com tabela automática de parâmetros Query chave-valor."
url: "https://xingzuoshe.cn/pt-br/development/url-encoder/"
lang: "pt-BR"
category: "Ferramentas para desenvolvedores"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Codificador URL e parser de Query

> Codifique e decodifique URLs em tempo real com tabela automática de parâmetros Query chave-valor.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/development/url-encoder/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Escolha Codificar ou Decodificar e cole a URL.
2. Veja a saída e os parâmetros decodificados abaixo.
3. Inverta ou copie o resultado.

## Downloads e limitações

Zero dependências externas.

## Caracteres comuns em URL

| Caractere | Codificado | Nota |
| --- | --- | --- |
| Espaço | %20 / + | Em query usa + ou %20 |
| UTF-8 | %E6%98%9F... | Cada byte vira %XX |
| & / = / ? | %26 / %3D / %3F | Preserva separadores |

## Perguntas frequentes

### Extrai parâmetros Query automaticamente?

Sim, exibe a tabela chave-valor logo abaixo.

### Decodifica + como espaço?

Sim, compatível com formulários.

### As URLs são enviadas ao servidor?

Não, tudo é local.

## Ferramentas relacionadas

- [Codificador Base64 e Data URI](https://xingzuoshe.cn/pt-br/development/encode-hash.md): Codifique e decodifique texto UTF-8 em Base64 / URL-Safe e converta arquivos locais para Data URI sem dependências.
- [Conversor de cURL para código](https://xingzuoshe.cn/pt-br/development/curl-converter.md): Converte comandos cURL em JavaScript fetch, Python requests, Go net/http e Java HttpClient localmente.
- [Decodificador JWT](https://xingzuoshe.cn/pt-br/development/jwt-decoder.md): Inspecione tokens JWT localmente com segmentos coloridos, JSON de Header/Payload e badges de expiração (iat/nbf/exp).
