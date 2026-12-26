---
title: "Analizador de expresiones Cron"
description: "Valida expresiones Cron de 5 campos con referencia interactiva, preajustes comunes y vista de las próximas 10 ejecuciones."
url: "https://xingzuoshe.cn/es/development/cron-parser/"
lang: "es"
category: "Desarrollo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Analizador de expresiones Cron

> Valida expresiones Cron de 5 campos con referencia interactiva, preajustes comunes y vista de las próximas 10 ejecuciones.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/development/cron-parser/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Introduce un Cron de 5 campos o elige un preajuste.
2. Pulsa en minuto/hora/día/mes/semana para consultar sintaxis.
3. Verifica las próximas 10 ejecuciones y copia la expresión.

## Descargas y limitaciones

Cero dependencias externas; sintaxis estándar de 5 campos.

## Referencia Cron de 5 campos

| Posición | Campo | Valores |
| --- | --- | --- |
| 1.º–2.º | Minuto / Hora | 0–59 / 0–23 (* , - /) |
| 3.º–4.º | Día / Mes | 1–31 / 1–12 |
| 5.º | Día semana | 0–6 (0/7 = dom, 1–5 = L–V) |

## Preguntas frecuentes

### ¿Qué zona horaria usa la vista previa?

La zona horaria local de tu navegador.

### ¿Admite rangos y pasos?

Sí, *, listas, rangos y pasos como */5.

### ¿Admite 6 campos con segundos?

Sigue el estándar Unix de 5 campos.

## Herramientas relacionadas

- [Timestamp Unix y cálculo de fechas](https://xingzuoshe.cn/es/development/timestamp-cron.md): Convierte marcas de tiempo Unix (s/ms) entre zonas horarias e ISO 8601 y calcula semana ISO y días laborables.
- [Probador de regex](https://xingzuoshe.cn/es/development/regex-tester.md): Prueba expresiones regulares en local con resaltado en vivo, grupos de captura, reemplazo y plantillas frecuentes.
- [Calculadora Linux chmod](https://xingzuoshe.cn/es/development/chmod-calculator.md): Convierte permisos rwx, octales (755, 644) y simbólicos de forma bidireccional y copia el comando chmod.
