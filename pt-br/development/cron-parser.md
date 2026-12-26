---
title: "Analisador de expressões Cron"
description: "Valida expressões Cron de 5 campos com referência interativa, presets comuns e prévia das próximas 10 execuções."
url: "https://xingzuoshe.cn/pt-br/development/cron-parser/"
lang: "pt-BR"
category: "Ferramentas para desenvolvedores"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Analisador de expressões Cron

> Valida expressões Cron de 5 campos com referência interativa, presets comuns e prévia das próximas 10 execuções.

- **Ferramenta interativa**: https://xingzuoshe.cn/pt-br/development/cron-parser/
- **Processamento local**: Arquivos e textos são processados localmente no navegador sem upload.

## Como usar

1. Digite um Cron de 5 campos ou clique em um preset.
2. Clique nos campos para consultar a sintaxe.
3. Confira as próximas 10 execuções e copie.

## Downloads e limitações

Zero dependências externas; padrão 5 campos.

## Referência Cron de 5 campos

| Posição | Campo | Valores |
| --- | --- | --- |
| 1º–2º | Minuto / Hora | 0–59 / 0–23 (* , - /) |
| 3º–4º | Dia / Mês | 1–31 / 1–12 |
| 5º | Dia semana | 0–6 (0/7 = dom, 1–5 = seg–sex) |

## Perguntas frequentes

### Qual fuso horário é usado?

O fuso horário local do navegador.

### Suporta intervalos e passos?

Sim, *, listas, intervalos e */5.

### Aceita 6 campos com segundos?

Segue o padrão Unix de 5 campos.

## Ferramentas relacionadas

- [Timestamp Unix e cálculo de datas](https://xingzuoshe.cn/pt-br/development/timestamp-cron.md): Relógio Unix ao vivo, conversor multi-fuso/ISO 8601 e calculadora de semana ISO e dias úteis sem dependências.
- [Testador de Regex](https://xingzuoshe.cn/pt-br/development/regex-tester.md): Teste expressões regulares localmente com destaque, grupos, substituição e modelos prontos.
- [Calculadora Linux chmod](https://xingzuoshe.cn/pt-br/development/chmod-calculator.md): Grade interativa R/W/X convertendo octal (755, 644) e simbólico com cópia rápida do comando chmod.
