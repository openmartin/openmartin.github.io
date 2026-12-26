---
title: "Détecteur de caractères invisibles"
description: "Repère et nettoie espaces insécables, caractères zéro largeur, BOM et contrôles bidirectionnels."
url: "https://xingzuoshe.cn/fr/development/invisible-chars/"
lang: "fr"
category: "Développement"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Détecteur de caractères invisibles

> Repère et nettoie espaces insécables, caractères zéro largeur, BOM et contrôles bidirectionnels.

- **Outil interactif**: https://xingzuoshe.cn/fr/development/invisible-chars/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Collez le texte ou chargez l’exemple.
2. Inspectez les codes Unicode surlignés.
3. Nettoyez ou copiez.

## Téléchargements et limites

Zéro dépendance externe.

## Caractères fréquents

| Code | Nom | Effet |
| --- | --- | --- |
| U+200B / U+FEFF | ZWSP / BOM | Casse les comparaisons |
| U+00A0 / U+202E | NBSP / RLO | Anomalies d’affichage |

## Questions fréquentes

### Code copié cassé ?

Souvent dû à ZWSP, BOM ou guillemets courbes.

### Sûr pour les emojis ?

Oui, seuls les contrôles ciblés partent.

### Hors ligne ?

Oui, zéro dépendance.

## Outils associés

- [Comparateur de texte](https://xingzuoshe.cn/fr/development/text-diff.md): Comparez deux textes ou extraits de code localement en vue côte à côte ou unifiée avec surlignage et export patch.
- [Testeur Regex](https://xingzuoshe.cn/fr/development/regex-tester.md): Testez vos expressions régulières en local avec surlignage, groupes, remplacement et modèles.
- [Outils texte par lots](https://xingzuoshe.cn/fr/office/text-utilities.md): Dédoublonner, trier, inverser, nettoyer les lignes vides, ajouter préfixe/suffixe et convertir la casse (camel/snake/kebab) en local.
