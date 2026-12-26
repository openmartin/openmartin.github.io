---
title: "Image vers tableau"
description: "Extrayez un tableau modifiable à partir d'une image et exportez-le au format Excel, Markdown, CSV ou JSON structuré."
url: "https://xingzuoshe.cn/fr/images/image-to-table/"
lang: "fr"
category: "Images"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Image vers tableau

> Extrayez un tableau modifiable à partir d'une image et exportez-le au format Excel, Markdown, CSV ou JSON structuré.

- **Outil interactif**: https://xingzuoshe.cn/fr/images/image-to-table/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Recadrez l'image pour n'en garder qu'un tableau complet et à l'orientation normale, puis téléversez-la.
2. Choisissez le mode Rapide ou Précis, examinez l'estimation du téléchargement et lancez la reconnaissance.
3. Vérifiez les cellules fusionnées par rapport à l'image, modifiez le texte et exportez votre tableau.

## Téléchargements et limites

En mode Rapide, les modèles et les dictionnaires représentent au total environ 39,0 Mo ; en mode Précis, environ 412,7 Mo, auxquels s'ajoutent les composants d'exécution. Excel conserve les cellules fusionnées. Dans Markdown et CSV, le texte est placé dans la cellule en haut à gauche. Examinez les mises en page complexes et l'écriture manuscrite.

## Modes de reconnaissance et formats d'export

| Mode / Format | Taille ou comportement | Quand le choisir |
| --- | --- | --- |
| Mode Rapide (SLANet+) | Modèles et dictionnaires ~39,0 Mo ; téléchargement rapide | Captures nettes et tableaux simples avec bordures |
| Mode Précis (TableFormer) | Modèles et dictionnaires ~412,7 Mo ; structure plus fidèle | En-têtes multi-niveaux, cellules fusionnées ou tableaux sans bordures |
| Excel (.xlsx) | Conserve les cellules fusionnées (~0,94 Mo au premier export) | Feuilles de calcul, factures et analyses chiffrées |
| Markdown / CSV / JSON | MD/CSV placent le texte fusionné en haut à gauche ; JSON garde les fusions | Documentation, scripts et pipelines de données |

## Questions fréquentes

### Comment obtenir la meilleure précision d'extraction ?

Recadrez l'image autour d'un seul tableau droit et bien lisible. Pour les en-têtes complexes ou tableaux sans bordures, passez en mode Précis.

### Quelle différence entre Excel, Markdown et CSV pour les cellules fusionnées ?

Excel (.xlsx) préserve chaque fusion de lignes et de colonnes. Markdown (première ligne en en-tête) et CSV inscrivent le texte fusionné dans la cellule supérieure gauche.

### Puis-je corriger le texte ou les fusions avant de télécharger ?

Oui. Double-cliquez sur une cellule ou utilisez la barre d'édition, fusionnez, scindez ou annulez vos actions : tous les exports reflètent vos modifications.

## Outils associés

- [Visionneuse Excel / CSV](https://xingzuoshe.cn/fr/office/spreadsheet-tool.md): Ouvrez .xlsx, .csv et .tsv localement, filtrez les lignes et exportez en CSV, JSON ou XLSX.
- [Image vers texte](https://xingzuoshe.cn/fr/images/image-to-text.md): Extrayez le texte et les nombres en chinois ou en anglais à partir d'une image, examinez le résultat et exportez un fichier TXT ou JSON.
- [PDF vers Markdown](https://xingzuoshe.cn/fr/pdf/pdf-to-markdown.md): Reconnaître le texte et les tableaux dans un PDF, comparer chaque page avec le Markdown et exporter les images détectées.
