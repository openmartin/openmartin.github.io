---
title: "Vidéo vers audio"
description: "Extrayez localement les pistes audio MP3, M4A ou WAV de vos vidéos, dont WAV mono 16 kHz prêt pour la transcription."
url: "https://xingzuoshe.cn/fr/video/video-to-audio/"
lang: "fr"
category: "Vidéo"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Vidéo vers audio

> Extrayez localement les pistes audio MP3, M4A ou WAV de vos vidéos, dont WAV mono 16 kHz prêt pour la transcription.

- **Outil interactif**: https://xingzuoshe.cn/fr/video/video-to-audio/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Déposez ou choisissez une vidéo MP4, MOV, MKV, WebM ou HEVC jusqu'à 200 Mo.
2. Choisissez le format de sortie (MP3, M4A, WAV stéréo ou WAV mono 16 kHz).
3. Cliquez sur « Extraire l'audio », écoutez le résultat puis téléchargez-le.

## Téléchargements et limites

Le premier lancement télécharge environ 32 Mo de FFmpeg (partagé avec HEVC vers MP4). Seule la première piste audio est extraite.

## Formats audio de sortie comparés

| Format | Codec et spécifications | Recommandé pour |
| --- | --- | --- |
| MP3 | libmp3lame · 192 kbps stéréo | Lecture universelle et partage |
| M4A | AAC · 192 kbps (faststart) | Compact et clair pour Apple et le web |
| WAV (standard) | PCM 16 bits · 44,1 kHz stéréo sans perte | Montage et archivage |
| WAV (16 kHz mono) | PCM 16 bits · 16 kHz mono | Prêt pour Audio vers texte sans décodeur supplémentaire |

## Questions fréquentes

### Pourquoi est-ce plus rapide que HEVC vers MP4 ?

L’option -vn ignore le réencodage vidéo et traite uniquement la première piste audio.

### Comment transcrire la parole d’une vidéo ?

Choisissez WAV 16 kHz mono puis ouvrez le fichier dans Audio vers texte via le lien affiché.

### Et si la vidéo ne contient aucune piste audio ?

L’outil signale clairement l’absence de son sans créer de fichier vide.

## Outils associés

- [Audio vers texte](https://xingzuoshe.cn/fr/audio/audio-to-text.md): Transcrivez des enregistrements en anglais ou en chinois, examinez les segments horodatés et exportez le texte ou les sous-titres.
- [Convertisseur et découpeur audio](https://xingzuoshe.cn/fr/audio/audio-converter.md): Convertissez MP3, M4A, WAV, OGG ou FLAC localement avec forme d'onde, découpe et réglage du gain.
- [HEVC vers MP4](https://xingzuoshe.cn/fr/video/hevc-to-mp4.md): Convertissez une vidéo H.265 en un fichier MP4 H.264 plus largement lisible, directement dans votre navigateur.
