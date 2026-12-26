---
title: "Supprimer l'arrière-plan d'une image"
description: "Isolez un sujet avec BiRefNet Lite 512 et enregistrez un fichier PNG transparent aux dimensions d'origine."
url: "https://xingzuoshe.cn/fr/images/background-remover/"
lang: "fr"
category: "Images"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Supprimer l'arrière-plan d'une image

> Isolez un sujet avec BiRefNet Lite 512 et enregistrez un fichier PNG transparent aux dimensions d'origine.

- **Outil interactif**: https://xingzuoshe.cn/fr/images/background-remover/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Sélectionnez une image au format JPG, PNG ou WebP.
2. Sélectionnez Supprimer l'arrière-plan. L'outil utilise WebGPU et float16 lorsque c'est pris en charge ; sinon, il bascule sur le CPU.
3. Comparez les bords du sujet avec ceux de l'image d'origine, puis téléchargez le fichier PNG transparent.

## Téléchargements et limites

Les poids Float16 font environ 98,5 Mo, et les poids Float32 environ 191,9 Mo. Une connexion à ModelScope est requise lors de la première utilisation. Le modèle à résolution 512 peut ne pas détecter les cheveux fins et les bords translucides.

## Moteurs d'exécution locale

| Moteur | Taille du modèle | Compatibilité et vitesse |
| --- | --- | --- |
| WebGPU + Float16 (automatique) | Environ 98,5 Mo | Navigateurs modernes avec WebGPU et float16 ; plus rapide et plus léger |
| CPU + Float32 (secours) | Environ 191,9 Mo | Fonctionne sans WebGPU ; plus lent sur les grandes images |

## Questions fréquentes

### La résolution de mon image est-elle réduite après suppression du fond ?

Non. BiRefNet Lite calcule le masque en résolution 512, mais le fichier PNG transparent téléchargé conserve exactement les dimensions d'origine.

### Pourquoi les cheveux fins ou le verre peuvent-ils nécessiter des retouches ?

Un masque en résolution 512 convient très bien aux produits et portraits nets, mais les mèches très fines ou bords translucides peuvent garder de légères imperfections.

### Mes images sont-elles envoyées vers un serveur ?

Non. Seuls les poids du modèle se téléchargent depuis ModelScope au premier usage ; le détourage et l'export PNG s'exécutent localement (JPG, PNG, WebP jusqu'à 50 Mo).

## Outils associés

- [Recadrer une image](https://xingzuoshe.cn/fr/images/image-crop-merge.md): Recadrez vos photos en ratio libre, formats courants ou photo d’identité avec rotation et miroir en local.
- [Filtres et réglages d’image](https://xingzuoshe.cn/fr/images/image-filters.md): Ajustez luminosité, contraste, saturation, teinte, sépia, niveaux de gris, flou et coins arrondis localement.
- [Compresseur d'images par lot](https://xingzuoshe.cn/fr/images/image-compressor.md): Compressez et redimensionnez vos images JPG, PNG, WebP ou HEIC en local par qualité, dimension max ou poids Ko avec export ZIP.
