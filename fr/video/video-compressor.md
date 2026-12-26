---
title: "Compresseur et découpeur vidéo"
description: "Découpez et compressez des vidéos courtes en MP4 H.264 localement par largeur, CRF et option muet."
url: "https://xingzuoshe.cn/fr/video/video-compressor/"
lang: "fr"
category: "Vidéo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Compresseur et découpeur vidéo

> Découpez et compressez des vidéos courtes en MP4 H.264 localement par largeur, CRF et option muet.

- **Outil interactif**: https://xingzuoshe.cn/fr/video/video-compressor/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Choisissez une vidéo (200 Mo max).
2. Réglez largeur, qualité et découpe.
3. Compressez et téléchargez.

## Téléchargements et limites

FFmpeg local mono-thread, idéal pour clips courts.

## Niveaux de qualité

| Niveau | CRF | Compromis |
| --- | --- | --- |
| Haute | 23 | Proche de l’original |
| Équilibré | 28 | Bon gain de poids |
| Minimale | 32 | Idéal messagerie |

## Questions fréquentes

### Comment compresser une vidéo sous 20 Mo pour WhatsApp ou Discord ?

Réduisez la largeur maximale (ex. 720p ou 480p), choisissez un niveau CRF plus élevé, coupez les passages inutiles ou désactivez l’audio si besoin, puis exportez en H.264 MP4.

### Pourquoi la compression vidéo dans le navigateur est-elle plus lente qu’un logiciel de bureau ?

Pour garantir zéro envoi vers un serveur, FFmpeg WebAssembly fonctionne sur un seul fil dans la mémoire du navigateur, ce qui convient particulièrement aux vidéos courtes.

### Quel format de fichier produit le compresseur vidéo ?

Toutes les vidéos compressées sont exportées en H.264 MP4 largement compatible avec les smartphones, navigateurs et applications de messagerie.

## Outils associés

- [HEVC vers MP4](https://xingzuoshe.cn/fr/video/hevc-to-mp4.md): Convertissez une vidéo H.265 en un fichier MP4 H.264 plus largement lisible, directement dans votre navigateur.
- [Pivoter, miroir et vitesse vidéo](https://xingzuoshe.cn/fr/video/video-transform.md): Corrigez l’orientation (90°/180°/270°), inversez et ajustez la vitesse (0,5×–2×) en local.
- [Vidéo vers GIF](https://xingzuoshe.cn/fr/video/video-to-gif.md): Créez des GIF nets et légers depuis de courts clips grâce à la palette en deux passes de FFmpeg.
