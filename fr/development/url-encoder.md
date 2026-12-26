---
title: "Encodeur URL & analyseur Query"
description: "Encodage/décodage URL temps réel avec tableau automatique des paramètres Query clé-valeur."
url: "https://xingzuoshe.cn/fr/development/url-encoder/"
lang: "fr"
category: "Développement"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Encodeur URL & analyseur Query

> Encodage/décodage URL temps réel avec tableau automatique des paramètres Query clé-valeur.

- **Outil interactif**: https://xingzuoshe.cn/fr/development/url-encoder/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Choisissez Encoder ou Décoder et collez une URL.
2. Consultez la sortie et le tableau des paramètres.
3. Inversez ou copiez le résultat.

## Téléchargements et limites

Zéro dépendance externe.

## Caractères URL courants

| Caractère | Encodé | Note |
| --- | --- | --- |
| Espace | %20 / + | Souvent + ou %20 en query |
| UTF-8 | %E6%98%9F... | Chaque octet devient %XX |
| & / = / ? | %26 / %3D / %3F | Préserve les séparateurs |

## Questions fréquentes

### Les paramètres Query sont-ils extraits ?

Oui, le tableau clé-valeur s’affiche automatiquement.

### Le signe + est-il décodé en espace ?

Oui, conforme aux formulaires web.

### Mes URLs quittent-elles le navigateur ?

Jamais, tout est local.

## Outils associés

- [Encodeur Base64 & Data URI](https://xingzuoshe.cn/fr/development/encode-hash.md): Encodez et décodez du texte UTF-8 en Base64 / URL-Safe et convertissez des fichiers locaux en Data URI sans dépendance.
- [Convertisseur cURL vers code](https://xingzuoshe.cn/fr/development/curl-converter.md): Convertit cURL en JavaScript fetch, Python requests, Go net/http et Java HttpClient en local.
- [Décodeur de jeton JWT](https://xingzuoshe.cn/fr/development/jwt-decoder.md): Inspectez un JWT localement avec segments colorés, JSON Header/Payload et badges d’expiration (iat/nbf/exp).
