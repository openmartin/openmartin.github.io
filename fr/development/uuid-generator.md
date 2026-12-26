---
title: "Générateur UUID & NanoID"
description: "Génère par lot UUID v4, UUID v7 (RFC 9562) et NanoID via Web Crypto avec majuscules, sans tirets et export .txt."
url: "https://xingzuoshe.cn/fr/development/uuid-generator/"
lang: "fr"
category: "Développement"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Générateur UUID & NanoID

> Génère par lot UUID v4, UUID v7 (RFC 9562) et NanoID via Web Crypto avec majuscules, sans tirets et export .txt.

- **Outil interactif**: https://xingzuoshe.cn/fr/development/uuid-generator/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Choisissez UUID v4, UUID v7 ou NanoID.
2. Réglez quantité (1–50) et options de format.
3. Copiez ou téléchargez en .txt.

## Téléchargements et limites

Zéro dépendance externe via crypto.getRandomValues.

## UUID v4 vs UUID v7 vs NanoID

| Format | Atouts | Usage |
| --- | --- | --- |
| UUID v4 | 122 bits aléatoires | Identifiants distribués |
| UUID v7 (RFC 9562) | Horodaté + aléatoire | Clés primaires triables |
| NanoID | 21 car. URL-safe | Liens courts |

## Questions fréquentes

### Pourquoi choisir UUID v7 ?

Triable par temps, il réduit la fragmentation d’index SQL.

### Aléa cryptographique ?

Oui, via crypto.getRandomValues.

### Sans tirets ou export .txt ?

Oui, options et téléchargement inclus.

## Outils associés

- [Générateur de mots de passe forts](https://xingzuoshe.cn/fr/development/password-uuid.md): Générez des mots de passe cryptographiques par lot avec curseur de longueur, filtre de caractères ambigus et jauge d’entropie.
- [Encodeur Base64 & Data URI](https://xingzuoshe.cn/fr/development/encode-hash.md): Encodez et décodez du texte UTF-8 en Base64 / URL-Safe et convertissez des fichiers locaux en Data URI sans dépendance.
- [Générateur SHA & vérification de fichier](https://xingzuoshe.cn/fr/development/hash-generator.md): Calcule SHA-256, SHA-512, SHA-384 et SHA-1 simultanément pour du texte ou des fichiers locaux avec comparaison.
