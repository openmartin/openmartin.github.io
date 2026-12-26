---
title: "Générateur SHA & vérification de fichier"
description: "Calcule SHA-256, SHA-512, SHA-384 et SHA-1 simultanément pour du texte ou des fichiers locaux avec comparaison."
url: "https://xingzuoshe.cn/fr/development/hash-generator/"
lang: "fr"
category: "Développement"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Générateur SHA & vérification de fichier

> Calcule SHA-256, SHA-512, SHA-384 et SHA-1 simultanément pour du texte ou des fichiers locaux avec comparaison.

- **Outil interactif**: https://xingzuoshe.cn/fr/development/hash-generator/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Saisissez un texte ou déposez un fichier pour calculer les 4 empreintes.
2. Activez majuscules si besoin et copiez.
3. Collez une empreinte attendue pour vérifier la correspondance.

## Téléchargements et limites

Zéro dépendance externe via Web Crypto API.

## Algorithmes SHA comparés

| Algorithme | Longueur hex | Usage |
| --- | --- | --- |
| SHA-256 | 64 car. | Somme de contrôle standard |
| SHA-512 / SHA-384 | 128 / 96 | Haute intégrité |
| SHA-1 | 40 | Compatibilité ancienne |

## Questions fréquentes

### Les fichiers sont-ils envoyés ?

Jamais, calcul local via Web Crypto API.

### Comment vérifier un hash officiel ?

Collez l’empreinte attendue en bas pour surligner la correspondance.

### Majuscules possibles ?

Oui, cochez Majuscules en haut.

## Outils associés

- [Encodeur Base64 & Data URI](https://xingzuoshe.cn/fr/development/encode-hash.md): Encodez et décodez du texte UTF-8 en Base64 / URL-Safe et convertissez des fichiers locaux en Data URI sans dépendance.
- [Générateur de mots de passe forts](https://xingzuoshe.cn/fr/development/password-uuid.md): Générez des mots de passe cryptographiques par lot avec curseur de longueur, filtre de caractères ambigus et jauge d’entropie.
- [Décodeur de jeton JWT](https://xingzuoshe.cn/fr/development/jwt-decoder.md): Inspectez un JWT localement avec segments colorés, JSON Header/Payload et badges d’expiration (iat/nbf/exp).
