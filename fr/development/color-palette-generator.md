---
title: "Sélecteur de couleur et générateur de palettes"
description: "Convertissez HEX, RGB, HSL, OKLCH et CMYK en direct, générez 5 harmonies et des nuances Tailwind 50–950 avec contraste WCAG, puis copiez en CSS, Tailwind ou JSON."
url: "https://xingzuoshe.cn/fr/development/color-palette-generator/"
lang: "fr"
category: "Développement"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Sélecteur de couleur et générateur de palettes

> Convertissez HEX, RGB, HSL, OKLCH et CMYK en direct, générez 5 harmonies et des nuances Tailwind 50–950 avec contraste WCAG, puis copiez en CSS, Tailwind ou JSON.

- **Outil interactif**: https://xingzuoshe.cn/fr/development/color-palette-generator/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Sélectionnez une couleur via le sélecteur, le champ texte, la pipette ou « Couleur aléatoire » pour synchroniser HEX, RGB, HSL, OKLCH et CMYK.
2. Explorez les harmonies complémentaire, analogue, triadique, complémentaire adjacente et monochrome et cliquez sur une nuance pour copier son code HEX.
3. Inspectez l’échelle 50–950 avec badges de contraste WCAG et copiez les variables CSS :root, la config Tailwind ou le JSON.

## Téléchargements et limites

Zéro dépendance externe ; calculs 100 % locaux. La pipette d’écran (EyeDropper API) est surtout disponible sur Chromium de bureau.

## Espaces colorimétriques, harmonies et exports

| Fonction | Ce qui est généré | Utilité |
| --- | --- | --- |
| 5 formats couleur | HEX, RGB, HSL, OKLCH et CMYK synchronisés | CSS web, espace perceptuel OKLCH et repère impression |
| 5 harmonies | Complémentaire, analogue, triadique, adjacente et monochrome | Construire une identité visuelle cohérente |
| Nuancier Tailwind 50–950 | 11 nuances avec badges de contraste WCAG blanc/noir | Design systems accessibles et états de survol |
| Export code | Variables CSS :root, config Tailwind ou JSON | Copier-coller immédiat dans vos feuilles de style |

## Questions fréquentes

### Pourquoi proposer OKLCH en plus de HEX et HSL ?

OKLCH est perceptuellement uniforme : deux teintes à même luminosité L gardent un contraste visuel cohérent, idéal pour des palettes UI harmonieuses.

### Que signifient les ratios sur l’échelle 50–950 ?

Ils mesurent le contraste WCAG 2.1 par rapport au texte blanc et au texte noir afin de vérifier immédiatement la lisibilité AA (≥4,5:1).

### Pourquoi la pipette d’écran n’est-elle pas disponible partout ?

Elle repose sur l’EyeDropper API, surtout prise en charge sur Chrome et Edge de bureau. Le sélecteur manuel reste disponible dans tous les navigateurs.

## Outils associés

- [Vérificateur de contraste WCAG](https://xingzuoshe.cn/fr/development/color-contrast.md): Contrôlez le contraste WCAG 2.1 AA/AAA avec aperçu texte et conversion HEX/RGB/HSL/OKLCH.
- [Pipette d’image et palette](https://xingzuoshe.cn/fr/images/image-color-picker.md): Extrayez la palette dominante et prélevez des pixels localement : HEX, RGB, HSL, OKLCH et variables CSS.
- [Générateur CSS : dégradé, ombre & verre](https://xingzuoshe.cn/fr/development/css-generator.md): Générez dégradés, box-shadow et effet verre backdrop-filter avec aperçu en direct.
