---
title: "Testador JSONPath online"
description: "Avalie consultas JSONPath ($.a.b, [*], [0], $..key) ao vivo no navegador com presets e contagem de itens."
url: "https://xingzuoshe.cn/pt-br/development/jsonpath-tester/"
lang: "pt-BR"
category: "Ferramentas para desenvolvedores"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Testador JSONPath online

> Avalie consultas JSONPath ($.a.b, [*], [0], $..key) ao vivo no navegador com presets e contagem de itens.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/development/jsonpath-tester/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Cole JSON à esquerda e digite a expressão JSONPath.
2. Veja as correspondências em tempo real.
3. Copie o resultado JSON.

## Downloads e limitações

Zero dependências externas.

## Guia rápido JSONPath

| Expressão | Significado | Exemplo |
| --- | --- | --- |
| $.a.b | Caminho direto | $.user.name |
| $.items[*].id | Curinga em array | $.items[*].title |
| $..price | Busca recursiva | $..id |

## Perguntas frequentes

### Avalia enquanto digito?

Sim, atualiza os resultados ao vivo.

### Por que retorna sempre um array?

É a convenção padrão de JSONPath.

### O JSON é enviado?

Não, tudo roda localmente.

## Ferramentas relacionadas

- [JSON para tipos de código](https://xingzuoshe.cn/pt-br/development/json-to-types.md): Converte JSON em TypeScript, Zod, JSON Schema, Go struct, Rust Serde, Python Pydantic e Java class sem dependências.
- [Formatador JSON](https://xingzuoshe.cn/pt-br/development/json-formatter.md): Valide, indente ou minimize JSON no seu navegador.
- [Ferramentas XML e XPath](https://xingzuoshe.cn/pt-br/development/xml-tools.md): Formate/compacte XML, converta para JSON, execute XPath e codifique/decodifique entidades HTML.
