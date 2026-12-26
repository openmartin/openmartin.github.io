---
title: "Décodeur de jeton JWT"
description: "Inspectez un JWT localement avec segments colorés, JSON Header/Payload et badges d’expiration (iat/nbf/exp)."
url: "https://xingzuoshe.cn/fr/development/jwt-decoder/"
lang: "fr"
category: "Développement"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Décodeur de jeton JWT

> Inspectez un JWT localement avec segments colorés, JSON Header/Payload et badges d’expiration (iat/nbf/exp).

- **Outil interactif**: https://xingzuoshe.cn/fr/development/jwt-decoder/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Collez votre jeton JWT ou chargez l’exemple.
2. Vérifiez les segments colorés et l’état d’expiration.
3. Copiez Header ou Payload formatés.

## Téléchargements et limites

Zéro dépendance externe ; sans vérification de signature serveur.

## Structure en trois segments d’un JWT

| Segment | Couleur | Contenu |
| --- | --- | --- |
| Header | Ambre | Algorithme alg et type typ |
| Payload | Vert | Claims et timestamps iat/nbf/exp |
| Signature | Ardoise | Signature serveur |

## Questions fréquentes

### Est-ce sûr pour des JWT réels ?

Oui, décodage 100 % local sans aucune requête réseau.

### La signature est-elle vérifiée ?

Non, aucune clé secrète n’est demandée.

### L’expiration est-elle détectée ?

Oui, exp est converti en date locale avec badge.

## Outils associés

- [Encodeur Base64 & Data URI](https://xingzuoshe.cn/fr/development/encode-hash.md): Encodez et décodez du texte UTF-8 en Base64 / URL-Safe et convertissez des fichiers locaux en Data URI sans dépendance.
- [Générateur SHA & vérification de fichier](https://xingzuoshe.cn/fr/development/hash-generator.md): Calcule SHA-256, SHA-512, SHA-384 et SHA-1 simultanément pour du texte ou des fichiers locaux avec comparaison.
- [Timestamp Unix & calcul de dates](https://xingzuoshe.cn/fr/development/timestamp-cron.md): Horloge Unix temps réel, convertisseur multi-fuseaux/ISO 8601 et calculateur de semaine ISO et jours ouvrés.
