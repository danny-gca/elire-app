---
name: suivi-candidats
description: Tenir à jour le statut des candidats d'élire - candidature annoncée, investie, officielle ou retirée, ralliements, nouveaux candidats, parrainages (500 signatures), dates du scrutin. À utiliser quand Danny demande « qui est encore candidat ? », « où en sont les signatures ? », « mets à jour les candidats », « X s'est retiré ? », après un vote de parti ou un ralliement, et pendant la période des parrainages.
---

# Suivi des candidats

Une question par candidat : est-il toujours en lice, et sur quelle preuve datée ? Le contenu des programmes relève de `collecter-donnees`, l'actualité générale de `veille-todo`.

## 1. État des lieux

```bash
date +%F
node -e 'for (const c of require("./data/candidats.json")) console.log([c.id, c.retrait ? "RETIRÉ " + c.retrait.date : c.candidature.statut + " " + c.candidature.date].join(" | "))'
```

Lire aussi les lignes datées de `todo.md`. Un candidat qui a déjà `retrait` est une archive : ne pas le reproposer. Un nom absent de la liste : regarder `todo.md`, puis le traiter comme une entrée possible (étape 4).

## 2. Vérifier d'abord le calendrier

Les dates peuvent changer, et un article plus ancien garde les anciennes. Avant de citer une date, lire la source officielle : le [communiqué de l'Élysée du 23/12/2026](https://www.elysee.fr/emmanuel-macron/2026/12/23/communique-de-presse-1) ou [info.gouv.fr](https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles) (Chrome seulement), puis le décret de convocation dès sa parution.

Clôture des parrainages : sixième vendredi avant le premier tour, à 18 h. Si une date citée dans la presse ne correspond pas à ce calcul, cette date est périmée.

## 3. Chercher

- Étendue : si Danny nomme des candidats, une recherche par nom, plus les recherches générales ci-dessous (un retrait inattendu sort là). Sinon, tous les candidats en lice.
- WebSearch en mode `extended`, toutes les recherches dans le même message : retraits et ralliements, nouveaux candidats déclarés, parrainages, puis une recherche par candidat dont le statut dépend d'un événement (vote de parti, décision de justice, annonce attendue).
- Repérer avec les listes (Wikipédia, chronologies), prouver avec la source : annonce du candidat, communiqué du parti, ou presse nationale qui rapporte le fait. Une liste ou un agrégateur ne prouve rien.
- Lire l'article qui porte la preuve, pas seulement son titre ni le résumé de la recherche. Page refusée ou mauvais article renvoyé : Claude in Chrome (`veille-todo`, étape 3). WebFetch résume : relire la citation exacte dans la page avant de l'écrire dans `data/`.
- Le vote d'un parti n'est pas le retrait de son candidat : il faut une source qui dit le retrait.

## 4. Classer

| Fait prouvé | Donnée (`data/candidats.json`) |
|---|---|
| Il annonce lui-même sa candidature, cité entre guillemets (« je suis candidat », « je le serai ») | `candidature.statut` : `annoncee` |
| Vote ou décision officielle de son parti | `investie` |
| Il figure sur la liste du Conseil constitutionnel | `officielle` |
| Il renonce ou se rallie | `retrait` : `date`, `sourceUrl`, et `soutienId` si la source dit qui il soutient |
| Liste publiée sans lui | `retrait` |
| « Pressenti », « envisage », cagnotte, ou candidat seulement selon le journaliste | rien : ligne dans `todo.md`, et question à Danny |

## 5. Parrainages

Toujours dire de quel chiffre on parle :

| Chiffre | Quand | Valeur |
|---|---|---|
| Promesse | avant le décret de convocation | déclarée par le candidat, invérifiable : citer qui le dit et la date |
| Validé | après l'ouverture | publié par le Conseil constitutionnel : seule source admise |

- 500 parrainages d'au moins 30 départements ou collectivités, 50 au plus par département : 500 promesses ne valent pas une candidature.
- Point de départ : [LCP, 25/11/2026](https://lcp.fr/actualites/presidentielle-2027-ou-en-sont-les-candidats-dans-leur-recolte-des-500-parrainages), puis chercher un chiffre plus récent pour chaque candidat ; garder le dernier en date.
- Avant l'ouverture, personne « n'a » ses 500 signatures.
- Pas de champ pour les parrainages dans `data/` : le chiffre va dans le compte rendu, jamais dans une biographie ni dans un statut.

## 6. Compte rendu

1. Statuts : une ligne par candidat nommé par Danny ou dont quelque chose a changé ; les autres en une phrase (« sans changement »).

| Candidat | Avant | Maintenant | Preuve (date, lien) |
|---|---|---|---|

2. Parrainages, du plus grand au plus petit :

| Candidat | Chiffre | Promesse ou validé | Qui le dit (date, lien) |
|---|---|---|---|

3. Ce qui n'a pas pu être lu.

## 7. Écrire

- Entrée ou retrait : proposer à Danny et attendre sa réponse, sauf s'il l'a déjà demandé pour ce candidat (message, ou ligne « si oui : `retrait` » du todo). Une question (« X est-il toujours candidat ? ») n'est pas un accord pour écrire.
- Entrée : suivre `collecter-donnees`.
- Retrait : ajouter `retrait` ; sortir ses propositions de `data/enjeux.json` (une question commune garde au moins 2 candidats en lice) et ses paires de `data/questions-distinctes.json` ; relire les votes de groupe des candidats restants (CONTRIBUTING, règle 11).
- Puis `npm run build:data:strict`, `npm run typecheck`, `npm run lint`, `npm test` (pas `npm run check` : il échoue tant que `src/data/dataset.json` n'est pas commité), `npm run valider -- <id> --par claude --note "..."`, et `node .claude/skills/verifier-donnees/scripts/sync-docs.mjs --fix`.
- Mettre `todo.md` à jour (`veille-todo`, étape 5). Rien n'est stagé ni commité.
