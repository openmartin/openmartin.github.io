---
title: "Descompilador de Java"
description: "Descompila archivos Java .class, JAR y WAR localmente en tu navegador con los motores CFR y Vineflower, navegación por paquetes, resaltado de sintaxis y exportación ZIP de todos los .java."
url: "https://xingzuoshe.cn/es/development/java-decompiler/"
lang: "es"
category: "Desarrollo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Descompilador de Java

> Descompila archivos Java .class, JAR y WAR localmente en tu navegador con los motores CFR y Vineflower, navegación por paquetes, resaltado de sintaxis y exportación ZIP de todos los .java.

- **Herramienta interactiva**: https://xingzuoshe.cn/es/development/java-decompiler/
- **Procesamiento local**: Los archivos y el texto se procesan localmente en tu navegador sin subir datos.

## Cómo usar la herramienta

1. Arrastra o selecciona uno o varios archivos .class, JAR, WAR, EAR o ZIP (hasta 200 MB en total), o pulsa Probar ejemplo.
2. Explora las clases agrupadas por paquete o filtra por nombre y haz clic en cualquiera para ver su versión de Java y código resaltado.
3. Cambia entre CFR 0.152 y Vineflower 1.12 cuando quieras, copia el código, descarga un .java o exporta todo en un ZIP.

## Descargas y limitaciones

Carga bajo demanda CFR (aprox. 3,1–6,4 MB) o Vineflower (aprox. 3,8–4,3 MB) y fflate desde jsDelivr con caché del navegador. Los JAR anidados dentro de fat JAR/WAR no se descomprimen automáticamente; el bytecode ofuscado conserva nombres sintéticos.

## Comparativa de motores de descompilación

| Motor | Ventajas | Ideal para |
| --- | --- | --- |
| CFR 0.152 | Amplia compatibilidad desde Java 8 hasta bytecode moderno y buena tolerancia a flujos complejos | Inspeccionar JAR de terceros y clases heredadas o de versiones mixtas |
| Vineflower 1.12 | Evolución moderna de Fernflower con salida más cercana al código escrito a mano en records, switch y lambdas | Leer bytecode moderno de Java 17/21 con mayor legibilidad |

## Preguntas frecuentes

### ¿Los archivos .class o JAR se suben a algún servidor?

No. La descompresión, el análisis de cabeceras y la descompilación con CFR o Vineflower se ejecutan íntegramente en un Web Worker local.

### ¿Funciona con fat JAR de Spring Boot o archivos WAR?

Sí, lee clases tanto en la raíz como dentro de BOOT-INF/classes y WEB-INF/classes. Los JAR de dependencias anidados no se extraen automáticamente para proteger la memoria del navegador.

### ¿Por qué las clases internas (Outer$Inner.class) no aparecen aparte?

Cuando la clase externa está presente, el descompilador integra automáticamente las clases anidadas dentro del archivo externo. Si subes una clase interna suelta, sí aparecerá en la lista.

### ¿Qué hago si una clase falla o se ve confusa?

Cambia el motor en el selector superior entre CFR 0.152 y Vineflower 1.12; sus heurísticas de reconstrucción son complementarias.

## Herramientas relacionadas

- [Extractor y creador ZIP / TAR](https://xingzuoshe.cn/es/office/archive-tool.md): Explora y extrae archivos ZIP, TAR y TAR.GZ o empaqueta varios archivos en ZIP o TAR localmente.
- [JSON a tipos de código](https://xingzuoshe.cn/es/development/json-to-types.md): Convierte JSON a TypeScript, Zod, JSON Schema, Go struct, Rust Serde, Python Pydantic y Java class sin dependencias.
- [Comparar texto](https://xingzuoshe.cn/es/development/text-diff.md): Compara dos bloques de texto o código localmente en vista paralela o unificada y copia el parche Diff.
