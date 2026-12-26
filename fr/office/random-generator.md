---
title: "Nombre aléatoire, dés et pile ou face"
description: "Générez des nombres aléatoires sans doublon ou triés, lancez des dés de JDR (D4–D100) avec modificateurs et tirez 1 à 100 pièces à pile ou face via Web Crypto."
url: "https://xingzuoshe.cn/fr/office/random-generator/"
lang: "fr"
category: "Bureau & fichiers"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Nombre aléatoire, dés et pile ou face

> Générez des nombres aléatoires sans doublon ou triés, lancez des dés de JDR (D4–D100) avec modificateurs et tirez 1 à 100 pièces à pile ou face via Web Crypto.

- **Outil interactif**: https://xingzuoshe.cn/fr/office/random-generator/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Dans « Nombres aléatoires », définissez min, max et quantité, activez sans doublon ou tri croissant, puis copiez le résultat.
2. Dans « Lancer de dés », choisissez D4 à D100, quantité et modificateur pour voir chaque dé, le total et l’historique.
3. Dans « Pile ou face », lancez de 1 à 100 pièces en une fois et consultez les compteurs et pourcentages.

## Téléchargements et limites

Zéro dépendance externe ; utilise crypto.getRandomValues avec échantillonnage par rejet sans biais de modulo.

## Trois modules aléatoires via Web Crypto

| Module | Paramètres | Garantie d’équité |
| --- | --- | --- |
| Nombres aléatoires | Plage entière libre, 1–1000 valeurs, sans doublon et trié | crypto.getRandomValues avec rejet sans biais de modulo |
| Lancer de dés | D4, D6, D8, D10, D12, D20, D100, 1–50 dés et modificateur | Tirage cryptographique indépendant par dé + historique |
| Pile ou face | 1 à 100 pièces en un clic avec statistiques en direct | Distribution équilibrée 50/50 pour décisions et probabilités |

## Questions fréquentes

### Pourquoi utiliser Web Crypto plutôt que Math.random() ?

crypto.getRandomValues() s’appuie sur le générateur cryptographique du système et l’échantillonnage par rejet supprime le biais de modulo.

### Combien de nombres uniques puis-je générer ?

Au maximum (max − min + 1). Si la quantité demandée dépasse la taille de l’intervalle, l’outil vous avertit immédiatement.

### Comment simuler un jet JDR comme 2d20+5 ?

Choisissez D20, quantité 2 et modificateur +5 dans « Lancer de dés » pour voir chaque face, la somme brute et le total final.

## Outils associés

- [Roue aléatoire & équipes](https://xingzuoshe.cn/fr/office/random-picker.md): Roue de tirage au sort et répartition en groupes via crypto.getRandomValues.
- [Générateur de mots de passe forts](https://xingzuoshe.cn/fr/development/password-uuid.md): Générez des mots de passe cryptographiques par lot avec curseur de longueur, filtre de caractères ambigus et jauge d’entropie.
- [Générateur UUID & NanoID](https://xingzuoshe.cn/fr/development/uuid-generator.md): Génère par lot UUID v4, UUID v7 (RFC 9562) et NanoID via Web Crypto avec majuscules, sans tirets et export .txt.
