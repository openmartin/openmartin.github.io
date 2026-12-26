---
title: "Analyseur d’expressions Cron"
description: "Valide les expressions Cron à 5 champs avec aide syntaxique interactive, préréglages et aperçu des 10 prochaines exécutions."
url: "https://xingzuoshe.cn/fr/development/cron-parser/"
lang: "fr"
category: "Développement"
price: "Free"
privacy: "Browser-local, zero upload"
---

# Analyseur d’expressions Cron

> Valide les expressions Cron à 5 champs avec aide syntaxique interactive, préréglages et aperçu des 10 prochaines exécutions.

- **Outil interactif**: https://xingzuoshe.cn/fr/development/cron-parser/
- **Traitement local**: Les fichiers et textes sont traités localement dans votre navigateur sans envoi.

## Comment l’utiliser

1. Saisissez un Cron à 5 champs ou choisissez un modèle.
2. Cliquez sur chaque champ pour consulter sa syntaxe.
3. Vérifiez les 10 prochains déclenchements et copiez.

## Téléchargements et limites

Zéro dépendance externe ; Cron standard à 5 champs.

## Référence Cron à 5 champs

| Position | Champ | Valeurs |
| --- | --- | --- |
| 1–2 | Minute / Heure | 0–59 / 0–23 (* , - /) |
| 3–4 | Jour / Mois | 1–31 / 1–12 |
| 5 | Jour semaine | 0–6 (0/7 = dim, 1–5 = lun–ven) |

## Questions fréquentes

### Quel fuseau horaire est utilisé ?

Le fuseau horaire local du navigateur.

### Les plages et pas sont-ils gérés ?

Oui, *, listes, plages et */5.

### Gère-t-il le format 6 champs ?

Non, syntaxe Unix standard à 5 champs.

## Outils associés

- [Timestamp Unix & calcul de dates](https://xingzuoshe.cn/fr/development/timestamp-cron.md): Horloge Unix temps réel, convertisseur multi-fuseaux/ISO 8601 et calculateur de semaine ISO et jours ouvrés.
- [Testeur Regex](https://xingzuoshe.cn/fr/development/regex-tester.md): Testez vos expressions régulières en local avec surlignage, groupes, remplacement et modèles.
- [Calculateur Linux chmod](https://xingzuoshe.cn/fr/development/chmod-calculator.md): Matrice R/W/X interactive convertissant permissions octales (755, 644) et symboliques avec copie de commande.
