---
title: "Décompilateur Java"
description: "Décompilez localement vos fichiers Java .class, JAR et WAR dans le navigateur avec CFR et Vineflower, navigation par paquets, coloration syntaxique et export ZIP de tous les .java."
url: "https://xingzuoshe.cn/fr/development/java-decompiler/"
lang: "fr"
category: "Développement"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Décompilateur Java

> Décompilez localement vos fichiers Java .class, JAR et WAR dans le navigateur avec CFR et Vineflower, navigation par paquets, coloration syntaxique et export ZIP de tous les .java.

- **Outil interactif**: https://xingzuoshe.cn/fr/development/java-decompiler/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Déposez ou choisissez un ou plusieurs fichiers .class, JAR, WAR, EAR ou ZIP (jusqu’à 200 Mo au total), ou cliquez sur Essayer l’exemple.
2. Parcourez les classes regroupées par paquet ou filtrez par nom, puis sélectionnez une classe pour inspecter sa version Java et son code coloré.
3. Basculez entre CFR 0.152 et Vineflower 1.12 à tout moment, copiez le code, téléchargez un fichier .java ou exportez tout le code source en ZIP.

## Téléchargements et limites

Charge à la demande CFR (env. 3,1–6,4 Mo) ou Vineflower (env. 3,8–4,3 Mo) ainsi que fflate depuis jsDelivr, puis utilise le cache du navigateur. Les JAR imbriqués dans un fat JAR/WAR ne sont pas décompressés automatiquement ; le bytecode obfusqué sans symboles conserve ses noms synthétiques.

## Comparaison des moteurs de décompilation

| Moteur | Atouts | Idéal pour |
| --- | --- | --- |
| CFR 0.152 | Large compatibilité de Java 8 au bytecode récent et bonne tolérance aux flux complexes | Inspecter des JAR tiers et des classes anciennes ou multi-versions |
| Vineflower 1.12 | Fork moderne de Fernflower produisant un code plus naturel pour records, switch et lambdas | Lire du bytecode Java 17/21 avec une syntaxe plus proche du code manuscrit |

## Questions fréquentes

### Mes fichiers .class ou JAR sont-ils envoyés sur un serveur ?

Non. La décompression, l’analyse des en-têtes et la décompilation CFR / Vineflower s’exécutent entièrement en local dans un Web Worker du navigateur.

### Les fat JAR Spring Boot et archives WAR sont-ils pris en charge ?

Oui, les classes situées à la racine ainsi que dans BOOT-INF/classes et WEB-INF/classes sont extraites automatiquement. Les JAR de dépendances imbriqués ne sont pas décompressés automatiquement.

### Pourquoi les classes internes (Outer$Inner.class) ne sont-elles pas listées séparément ?

Lorsque la classe englobante est présente, le décompilateur fusionne automatiquement les classes internes dans son code source. Un fichier interne importé seul reste décompilable directement.

### Que faire si une classe produit un résultat imparfait ?

Changez de moteur en haut entre CFR 0.152 et Vineflower 1.12 : leurs stratégies de reconstruction sont complémentaires.

## Outils associés

- [Outil d’archives ZIP / TAR](https://xingzuoshe.cn/fr/office/archive-tool.md): Ouvrez et extrayez ZIP, TAR et TAR.GZ ou créez des archives ZIP/TAR dans le navigateur.
- [JSON vers types de code](https://xingzuoshe.cn/fr/development/json-to-types.md): Convertit JSON en TypeScript, Zod, JSON Schema, Go struct, Rust Serde, Python Pydantic et Java class sans dépendance.
- [Comparateur de texte](https://xingzuoshe.cn/fr/development/text-diff.md): Comparez deux textes ou extraits de code localement en vue côte à côte ou unifiée avec surlignage et export patch.
