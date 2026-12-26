---
title: "Calculateur Linux chmod"
description: "Matrice R/W/X interactive convertissant permissions octales (755, 644) et symboliques avec copie de commande."
url: "https://xingzuoshe.cn/fr/development/chmod-calculator/"
lang: "fr"
category: "Développement"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Calculateur Linux chmod

> Matrice R/W/X interactive convertissant permissions octales (755, 644) et symboliques avec copie de commande.

- **Outil interactif**: https://xingzuoshe.cn/fr/development/chmod-calculator/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Cochez les cases R/W/X ou saisissez une valeur octale.
2. Ou choisissez un préréglage courant.
3. Copiez la chaîne symbolique ou la commande chmod.

## Téléchargements et limites

Zéro dépendance externe ; permissions Unix 000–777.

## Permissions chmod courantes

| Octal | Symbolique | Usage |
| --- | --- | --- |
| 755 | rwxr-xr-x | Dossiers et scripts exécutables |
| 644 | rw-r--r-- | Fichiers standard |
| 600 / 400 | rw------- / r-------- | Clés privées SSH |

## Questions fréquentes

### Différence entre 755 et 644 ?

755 ajoute le droit d’exécution pour dossiers et scripts ; 644 sert aux fichiers ordinaires.

### Pourquoi 600 pour SSH ?

OpenSSH refuse une clé lisible par d’autres utilisateurs.

### La saisie octale met-elle à jour la grille ?

Oui, la synchronisation est bidirectionnelle.

## Outils associés

- [Calculateur de sous-réseau IPv4 CIDR](https://xingzuoshe.cn/fr/development/net-chmod-calc.md): Calcule réseau, broadcast, masque, wildcard, plage d’hôtes et masque binaire localement sans dépendance.
- [Générateur de .gitignore](https://xingzuoshe.cn/fr/development/gitignore-generator.md): Combinez 22 modèles (langages, frameworks, IDE, OS) avec déduplication automatique des règles.
- [Convertisseur de bases (BigInt)](https://xingzuoshe.cn/fr/office/base-converter.md): Convertisseur d’entiers BigInt entre bases 2 et 36 avec cartes synchronisées BIN, OCT, DEC, HEX, BASE32 et BASE36.
