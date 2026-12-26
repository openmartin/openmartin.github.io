---
title: "Compteur de tokens LLM & RAG"
description: "Estimateur de tokens sans dépendance avec barres GPT/Claude/Gemini et aperçu du découpage RAG."
url: "https://xingzuoshe.cn/fr/development/llm-token-counter/"
lang: "fr"
category: "Développement"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Compteur de tokens LLM & RAG

> Estimateur de tokens sans dépendance avec barres GPT/Claude/Gemini et aperçu du découpage RAG.

- **Outil interactif**: https://xingzuoshe.cn/fr/development/llm-token-counter/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Collez votre prompt ou code.
2. Comparez l’usage du contexte.
3. Réglez taille et chevauchement RAG.

## Téléchargements et limites

Zéro dépendance externe (estimation heuristique).

## Fenêtres de contexte

| Modèle | Limite | Note |
| --- | --- | --- |
| GPT-4o / o3 | 128K tokens | Estimation heuristique |
| Claude / Gemini | 200K / 1M tokens | Barre en direct |

## Questions fréquentes

### Compte exact ?

Approximation rapide de type BPE.

### Chevauchement RAG ?

10 % à 20 % de la taille du bloc.

### Envoi serveur ?

Non, 100 % local.

## Outils associés

- [Détecteur de caractères invisibles](https://xingzuoshe.cn/fr/development/invisible-chars.md): Repère et nettoie espaces insécables, caractères zéro largeur, BOM et contrôles bidirectionnels.
- [Comparateur de texte](https://xingzuoshe.cn/fr/development/text-diff.md): Comparez deux textes ou extraits de code localement en vue côte à côte ou unifiée avec surlignage et export patch.
- [Aperçu Markdown & export](https://xingzuoshe.cn/fr/development/markdown-preview.md): Éditez Markdown en direct avec nettoyage DOMPurify, export HTML/.md et impression PDF.
