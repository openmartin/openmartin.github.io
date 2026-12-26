---
title: "Comparateur de texte"
description: "Comparez deux textes ou extraits de code localement en vue côte à côte ou unifiée avec surlignage et export patch."
url: "https://xingzuoshe.cn/fr/development/text-diff/"
lang: "fr"
category: "Développement"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Comparateur de texte

> Comparez deux textes ou extraits de code localement en vue côte à côte ou unifiée avec surlignage et export patch.

- **Outil interactif**: https://xingzuoshe.cn/fr/development/text-diff/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Collez le texte d'origine à gauche et le texte modifié à droite, ou chargez l'exemple.
2. Cliquez sur « Comparer » puis ajustez la vue et les options d'espaces ou de casse.
3. Consultez le bilan des ajouts et suppressions et copiez le patch Unified Diff si besoin.

## Téléchargements et limites

Fonctionne entièrement dans la mémoire du navigateur sans téléchargement. Les très longues lignes sont surlignées intégralement.

## Vues et options de comparaison

| Option | Comportement | Usages courants |
| --- | --- | --- |
| Côte à côte | Deux colonnes avec surlignage inline | Revue de code, configs et textes longs |
| Vue unifiée | Liste +/- en colonne unique | Lecture mobile et journaux |
| Ignorer espaces / casse | Normalise les espaces ou la casse | Écarter le bruit de mise en forme |
| Copier Unified Diff | Génère un patch standard --- / +++ / @@ | Partager dans une revue ou une issue |

## Questions fréquentes

### Mon texte est-il envoyé vers un serveur ?

Non. Le calcul Myers Diff se fait instantanément en JavaScript local dans votre navigateur.

### Les mots modifiés dans une ligne sont-ils surlignés ?

Oui. La vue côte à côte met précisément en évidence les segments modifiés.

### Est-il sûr de coller du HTML ou des scripts ?

Oui. L’affichage repose uniquement sur textContent, jamais sur innerHTML.

## Outils associés

- [Formateur JSON](https://xingzuoshe.cn/fr/development/json-formatter.md): Validez, indentez ou minifiez du JSON dans votre navigateur.
- [Détecteur de caractères invisibles](https://xingzuoshe.cn/fr/development/invisible-chars.md): Repère et nettoie espaces insécables, caractères zéro largeur, BOM et contrôles bidirectionnels.
- [Testeur Regex](https://xingzuoshe.cn/fr/development/regex-tester.md): Testez vos expressions régulières en local avec surlignage, groupes, remplacement et modèles.
