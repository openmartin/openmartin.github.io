---
title: "Extracteur de métadonnées EXIF"
description: "Extrayez toutes les données EXIF photo : boîtier, objectif, exposition, coordonnées GPS (décimal et DMS) et tags IPTC/XMP/ICC en local avec recherche et export JSON/CSV."
url: "https://xingzuoshe.cn/fr/images/exif-viewer/"
lang: "fr"
category: "Images"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Extracteur de métadonnées EXIF

> Extrayez toutes les données EXIF photo : boîtier, objectif, exposition, coordonnées GPS (décimal et DMS) et tags IPTC/XMP/ICC en local avec recherche et export JSON/CSV.

- **Outil interactif**: https://xingzuoshe.cn/fr/images/exif-viewer/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Déposez, sélectionnez ou collez (Ctrl+V) jusqu’à 30 photos, ou cliquez sur « Charger une photo exemple » pour tester aussitôt.
2. Consultez le résumé appareil/exposition, les coordonnées GPS avec liens carte, puis filtrez ou recherchez dans toute la table.
3. Copiez un champ ou le résumé photo, ou exportez les métadonnées en JSON ou CSV (unitaire ou par lot).

## Téléchargements et limites

Prend en charge JPG, HEIC/HEIF, TIFF, PNG, WebP et AVIF jusqu’à 50 Mo chacun. Charge exifr à la demande depuis jsDelivr sans aucun envoi.

## Métadonnées prises en charge par format

| Format | Blocs extractibles | Remarque |
| --- | --- | --- |
| JPEG / JPG | EXIF, GPS, IPTC, XMP, ICC, miniature | Métadonnées les plus complètes sur appareil photo et mobile |
| HEIC / HEIF | EXIF, GPS, XMP, ICC | Format natif iPhone analysé localement |
| TIFF / PNG / WebP / AVIF | EXIF, IHDR, XMP, ICC | Les captures et réseaux sociaux suppriment souvent l’EXIF |

## Questions fréquentes

### Pourquoi certaines photos n’affichent-elles ni appareil ni GPS ?

Les messageries, réseaux sociaux et captures d’écran suppriment généralement les données EXIF et GPS. Utilisez le fichier photo original.

### Mes photos ou coordonnées GPS sont-elles envoyées sur un serveur ?

Non. Toute l’extraction se déroule en mémoire dans votre navigateur via exifr.

### Quelle différence avec le nettoyeur EXIF ?

Cet outil permet l’inspection complète, la recherche et l’export JSON/CSV ; le nettoyeur EXIF supprime sans perte les métadonnées privées avant partage.

## Outils associés

- [Nettoyeur de métadonnées EXIF](https://xingzuoshe.cn/fr/images/image-exif-cleaner.md): Consultez les infos appareil, date et GPS de vos photos et supprimez les données EXIF localement sans perte sur JPEG.
- [Convertisseur de format d'image](https://xingzuoshe.cn/fr/images/image-format-converter.md): Convertissez des photos et des graphiques en JPG, PNG ou WebP, ajustez la qualité et prévisualisez le résultat.
- [Compresseur d'images par lot](https://xingzuoshe.cn/fr/images/image-compressor.md): Compressez et redimensionnez vos images JPG, PNG, WebP ou HEIC en local par qualité, dimension max ou poids Ko avec export ZIP.
