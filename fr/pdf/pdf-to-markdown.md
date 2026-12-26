---
title: "PDF vers Markdown"
description: "Reconnaître le texte et les tableaux dans un PDF, comparer chaque page avec le Markdown et exporter les images détectées."
url: "https://xingzuoshe.cn/fr/pdf/pdf-to-markdown/"
lang: "fr"
category: "PDF"
price: "Free"
privacy: "Browser-local, zero upload"
---

# PDF vers Markdown

> Reconnaître le texte et les tableaux dans un PDF, comparer chaque page avec le Markdown et exporter les images détectées.

- **Outil interactif**: https://xingzuoshe.cn/fr/pdf/pdf-to-markdown/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Choisissez un PDF d'une taille maximale de 100 Mo et de 50 pages, et prévisualisez le document d'origine.
2. Commencez la conversion. Parcourez les pages au fur et à mesure qu'elles sont prêtes, ou basculez entre le PDF et le Markdown sur mobile.
3. Examinez le résultat, copiez une page ou le document entier, ou téléchargez le Markdown avec ses images au format ZIP.

## Téléchargements et limites

Les équations sont ignorées. Les tableaux Markdown ne peuvent pas conserver les cellules fusionnées. Vérifiez les colonnes, les mises en page complexes et les scans à faible résolution. Déchiffrez les PDF protégés avant utilisation.

## Options d'exportation et composants modèles

| Option / Composant | Sortie ou taille | Usage recommandé |
| --- | --- | --- |
| Copier la page / tout le texte | Markdown brut copié dans le presse-papiers | Coller rapidement dans des notes, éditeurs ou prompts d'IA |
| Télécharger Markdown (.md) | Document Markdown unique avec titres, paragraphes et tableaux | Archiver dans Obsidian, Notion ou un dépôt Git |
| Télécharger Markdown + images (ZIP) | Fichier .md lié aux images PNG par chemins relatifs | Archivage hors ligne complet des PDF illustrés |
| Modèles mise en page & OCR | Docling Heron INT8 (~68,5 Mo) + PP-OCRv6 (~31,2 Mo) | Pages courantes ; TableFormer (~381,5 Mo) ne se charge qu'en présence de tableaux |

## Questions fréquentes

### Cela fonctionne-t-il sur des PDF numérisés (images uniquement) ?

Oui. Chaque page subit une analyse de mise en page et un OCR afin de convertir aussi bien les PDF natifs que les scans. Relisez les scans flous ou multi-colonnes face à l'aperçu original.

### Pourquoi les formules mathématiques ou cellules fusionnées ne sont-elles pas conservées ?

Les équations sont ignorées et les tableaux Markdown standard ne gèrent pas les fusions de cellules. Pour des tableaux complexes, utilisez « Image vers tableau » afin d'exporter en Excel.

### Pourquoi les images ne s'affichent-elles pas après extraction du ZIP ?

Le fichier .md référence les images PNG via des chemins relatifs. Décompressez toute l'archive en conservant l'arborescence au lieu de déplacer uniquement le fichier .md.

### Puis-je convertir un PDF protégé par mot de passe ?

Non. Déchiffrez d'abord le PDF avec votre lecteur habituel avant de l'importer ici.

## Outils associés

- [Extraire le texte PDF](https://xingzuoshe.cn/fr/pdf/pdf-extract-text.md): Extrayez instantanément le texte sélectionnable d’un PDF numérique sans IA et exportez en TXT.
- [PDF vers images](https://xingzuoshe.cn/fr/pdf/pdf-to-images.md): Convertissez les pages d'un PDF en images PNG, JPG ou WebP dans le navigateur, choisissez vos pages et téléchargez en ZIP.
- [Image vers tableau](https://xingzuoshe.cn/fr/images/image-to-table.md): Extrayez un tableau modifiable à partir d'une image et exportez-le au format Excel, Markdown, CSV ou JSON structuré.
