---
title: "Calculadora Linux chmod"
description: "Convierte permisos rwx, octales (755, 644) y simbólicos de forma bidireccional y copia el comando chmod."
url: "https://xingzuoshe.cn/es/development/chmod-calculator/"
lang: "es"
category: "Desarrollo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Calculadora Linux chmod

> Convierte permisos rwx, octales (755, 644) y simbólicos de forma bidireccional y copia el comando chmod.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/development/chmod-calculator/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Marca casillas R/W/X o escribe un valor octal.
2. O usa un preajuste frecuente (755, 644, 600).
3. Copia el texto simbólico o el comando completo.

## Descargas y limitaciones

Cero dependencias externas; permisos Unix estándar 000–777.

## Permisos chmod frecuentes

| Octal | Simbólico | Uso |
| --- | --- | --- |
| 755 | rwxr-xr-x | Directorios y scripts ejecutables |
| 644 | rw-r--r-- | Archivos de configuración y web |
| 600 / 400 | rw------- / r-------- | Claves privadas SSH |

## Preguntas frecuentes

### ¿Diferencia entre 755 y 644?

755 añade permiso de ejecución para scripts y carpetas; 644 es para archivos normales.

### ¿Por qué SSH exige 600?

OpenSSH rechaza claves legibles por otros usuarios.

### ¿Es bidireccional?

Sí, al escribir el octal se actualizan las casillas y el comando.

## Herramientas relacionadas

- [Calculadora de subred IPv4 CIDR](https://xingzuoshe.cn/es/development/net-chmod-calc.md): Calcula dirección de red, broadcast, máscara, wildcard, rango de hosts utilizables y máscara binaria sin dependencias.
- [Generador de .gitignore](https://xingzuoshe.cn/es/development/gitignore-generator.md): Combina 22 plantillas de lenguajes, frameworks, IDEs y sistemas operativos eliminando reglas duplicadas.
- [Conversor de bases numéricas (BigInt)](https://xingzuoshe.cn/es/office/base-converter.md): Convierte enteros grandes entre bases 2 y 36 con BigInt y tarjetas sincronizadas BIN, OCT, DEC, HEX, BASE32 y BASE36.
