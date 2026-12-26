---
title: "Annoter, remplir et biffer un PDF"
description: "Ajoutez texte, surlignage, dessin à main levée, coches et biffage noir/blanc sur vos PDF en local, avec option de rastérisation permanente sans aucun envoi serveur."
url: "https://xingzuoshe.cn/fr/pdf/pdf-editor/"
lang: "fr"
category: "PDF"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Annoter, remplir et biffer un PDF

> Ajoutez texte, surlignage, dessin à main levée, coches et biffage noir/blanc sur vos PDF en local, avec option de rastérisation permanente sans aucun envoi serveur.

- **Outil interactif**: https://xingzuoshe.cn/fr/pdf/pdf-editor/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Déposez ou choisissez un PDF jusqu’à 100 Mo et naviguez jusqu’à la page à modifier.
2. Sélectionnez Texte, Surligner, Masquer (noir), Masquer (blanc), Stylo, Coche (✓) ou Croix (✕) et annotez la page avec annulation et effacement par page.
3. Cochez « Rastériser les pages biffées » pour supprimer définitivement le texte sous-jacent, puis cliquez sur « Exporter le PDF modifié ».

## Téléchargements et limites

Charge pdfjs-dist et pdf-lib à la demande depuis jsDelivr ; vos PDF restent locaux. Le mode standard superpose des calques PNG transparents ; la rastérisation rend le masquage irréversible. Déverrouillez d’abord les PDF chiffrés.

## Export standard vs biffage permanent rastérisé

| Option d’export | Fonctionnement | Recommandé pour |
| --- | --- | --- |
| Export standard | Superpose des calques PNG nets tout en gardant le texte original sélectionnable | Remplir des formulaires, annoter, surligner et cocher |
| Rastériser les pages biffées | Fusionne les caches noirs dans une image définitive qui détruit le texte sous-jacent | Masquer irréversiblement numéros, IBAN, adresses ou montants |
| Annuler / effacer par page | Historique propre à chaque page du document | Ajuster finement vos annotations avant export |

## Questions fréquentes

### Pourquoi un simple rectangle noir ne suffit-il pas à censurer un PDF ?

Sans rastérisation, le texte original reste présent sous le rectangle et peut être copié ou recherché. L’option de rastérisation convertit les pages biffées en image irréversible.

### Mes fichiers PDF sont-ils envoyés sur un serveur ?

Non. pdfjs-dist et pdf-lib s’exécutent entièrement dans la mémoire locale de votre navigateur.

### Puis-je réorganiser des paragraphes déjà présents dans le PDF ?

L’outil est dédié au remplissage, à l’annotation et au biffage rapide : vous pouvez masquer un ancien texte en blanc puis saisir le nouveau par-dessus. Déverrouillez d’abord les PDF protégés.

## Outils associés

- [Signer et tamponner un PDF](https://xingzuoshe.cn/fr/pdf/pdf-sign.md): Dessinez votre signature, importez un tampon ou créez un cachet texte localement sans upload.
- [Filigrane et numérotation PDF](https://xingzuoshe.cn/fr/pdf/pdf-watermark.md): Ajoutez des filigranes diagonaux répétés et des numéros de page automatiques en local avec aperçu en direct.
- [Organiser les pages PDF](https://xingzuoshe.cn/fr/pdf/pdf-organizer.md): Pivotez, réorganisez, dupliquez ou supprimez visuellement les pages d'un PDF et exportez un nouveau fichier.
