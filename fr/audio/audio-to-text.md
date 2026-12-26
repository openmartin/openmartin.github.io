---
title: "Audio vers texte"
description: "Transcrivez des enregistrements en anglais ou en chinois, examinez les segments horodatés et exportez le texte ou les sous-titres."
url: "https://xingzuoshe.cn/fr/audio/audio-to-text/"
lang: "fr"
category: "Audio"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Audio vers texte

> Transcrivez des enregistrements en anglais ou en chinois, examinez les segments horodatés et exportez le texte ou les sous-titres.

- **Outil interactif**: https://xingzuoshe.cn/fr/audio/audio-to-text/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Choisissez un enregistrement ou déposez-en un d'une taille maximale de 100 Mo et d'une durée maximale de 30 minutes.
2. Sélectionnez la langue de l'enregistrement et le modèle Whisper, puis lancez la transcription.
3. Sélectionnez un horodatage pour écouter, modifiez la transcription et exportez en TXT ou SRT.

## Téléchargements et limites

Whisper base pèse environ 80 Mo et Whisper small environ 252 Mo. Le bruit, les dialectes et le silence peuvent entraîner des erreurs. L'outil n'identifie pas les locuteurs individuels.

## Modèles Whisper et formats d'export

| Option | Taille / format | Usage recommandé |
| --- | --- | --- |
| Standard · Whisper base | Modèle ~80 Mo ; téléchargement et transcription rapides | Enregistrements clairs d'une seule voix avec peu de bruit |
| Haute précision · Whisper small | Modèle ~252 Mo ; meilleure précision | Débit rapide, vocabulaire technique ou léger bruit ambiant |
| Texte brut (TXT) | Transcription relue en paragraphes | Comptes rendus, articles et notes d'entretien |
| Sous-titres (SRT) | Sous-titres SubRip horodatés | Import direct dans Premiere, DaVinci Resolve, CapCut ou YouTube |

## Questions fréquentes

### Pourquoi un MP3 ou M4A télécharge-t-il un module supplémentaire par rapport au WAV ?

Un WAV PCM mono 16 kHz est lu directement par le runtime de ~23 Mo. Les formats MP3, M4A ou OGG chargent un décodeur additionnel d'environ 32 Mo mis en cache par le navigateur.

### L'outil identifie-t-il les différents intervenants ?

Non. La séparation des locuteurs n'est pas prise en charge. Cliquez sur n'importe quel horodatage pour réécouter et corriger le passage directement.

### Quelles sont les limites de taille et de durée ?

Jusqu'à 100 Mo et 30 minutes par fichier WAV, MP3, M4A ou OGG. Découpez les longues réunions en segments plus courts.

## Outils associés

- [Vidéo vers audio](https://xingzuoshe.cn/fr/video/video-to-audio.md): Extrayez localement les pistes audio MP3, M4A ou WAV de vos vidéos, dont WAV mono 16 kHz prêt pour la transcription.
- [Synthèse vocale en mandarin](https://xingzuoshe.cn/fr/audio/chinese-text-to-speech.md): Convertissez un texte chinois en voix mandarine, écoutez le résultat et téléchargez un fichier WAV.
- [Convertir et décaler sous-titres](https://xingzuoshe.cn/fr/video/subtitle-converter.md): Convertissez SRT/WebVTT/TXT en local, décalez les timings et fusionnez deux langues.
