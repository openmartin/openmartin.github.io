---
title: "Gerador de senhas fortes"
description: "Gere senhas criptográficas em lote com controle de tamanho, filtro de caracteres ambíguos e medidor de entropia."
url: "https://xingzuoshe.cn/pt-br/development/password-uuid/"
lang: "pt-BR"
category: "Ferramentas para desenvolvedores"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Gerador de senhas fortes

> Gere senhas criptográficas em lote com controle de tamanho, filtro de caracteres ambíguos e medidor de entropia.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/development/password-uuid/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Ajuste tamanho (8–64) e conjuntos de caracteres.
2. Veja entropia em bits e indicador de força.
3. Copie individualmente ou tudo de uma vez.

## Downloads e limitações

Zero dependências externas; crypto.getRandomValues sem salvar histórico.

## Tipos

| Tipo | Vantagem | Uso |
| --- | --- | --- |
| Senha | Entropia real | Contas |
| UUID v4 | Aleatório | Geral |
| UUID v7 | Ordenado no tempo | Banco de dados |
| NanoID | Curto URL-safe | Links |

## Perguntas frequentes

### Excluir 0O1lI?

Evita erro ao digitar.

### v7 vs v4?

v7 inclui prefixo de timestamp.

### Salva senhas?

Nunca.

## Ferramentas relacionadas

- [Gerador UUID e NanoID](https://xingzuoshe.cn/pt-br/development/uuid-generator.md): Gere lotes de UUID v4, UUID v7 (RFC 9562) e NanoID via Web Crypto com maiúsculas, sem hífens e exportação .txt.
- [Gerador SHA e checksum de arquivos](https://xingzuoshe.cn/pt-br/development/hash-generator.md): Calcula SHA-256, SHA-512, SHA-384 e SHA-1 simultaneamente para texto ou arquivos locais com comparação de hash esperado.
- [Roleta aleatória e grupos](https://xingzuoshe.cn/pt-br/office/random-picker.md): Roleta de sorteio e divisão de times justa com crypto.getRandomValues.
