---
name: collecter-donnees
description: Récupérer et ajouter des données à élire (nouveau candidat, parti, propositions de programme, loi ou scrutin avec les votes des candidats), au bon format et avec des sources vérifiables. À utiliser pour compléter un candidat, intégrer un programme 2027 publié, ajouter un scrutin, ou mettre à jour une candidature.
---

# Collecter des données

Tout ajout suit `CONTRIBUTING.md` et se termine par le skill `verifier-donnees`. Rien n'est ajouté sans source précise.

## Sources, par ordre de préférence

1. Document officiel du candidat ou du parti : programme 2027 (PDF), livret thématique, site de campagne.
2. Discours ou entretien publié par le candidat (vidéo ou transcription officielle).
3. Presse de référence qui **cite** le candidat entre guillemets (pas un résumé).
4. Pour les votes : pages officielles des scrutins (Assemblée, Sénat, Parlement européen) et leur analyse par groupe.

Un programme 2022 reste utilisable tant qu'aucun programme 2027 n'est publié ; le dire dans `contexte`.

## Ajouter un candidat

1. Vérifier la candidature (`annoncee` ou `investie`, datée, avec source). Une simple rumeur ne suffit pas.
2. `data/partis.json` si le parti manque : `id`, `nom` (graphie du parti), `sigle` (seulement s'il l'utilise lui-même ou si la presse le fait ; sinon, aucun), `couleur` (celle de son logo), `nuanceOfficielle` (la nuance attribuée par le ministère de l'Intérieur à la dernière élection nationale du parti : `code`, `libelle`, `election`, `sourceUrl` ; absente s'il n'a jamais été classé, sans rien inventer), `siteWeb` (absent s'il est introuvable). Un candidat sans parti ni mouvement n'a pas de `partiId` : l'app affiche « Indépendant ».
3. `data/candidats.json` : `id` kebab-case (`prenom-nom`), `nom`, `partiId` (son parti ; un mouvement de campagne seulement s'il est une structure politique déclarée, association de financement ou mouvement enregistré auprès de la CNCCFP, sinon son étiquette d'origine ou aucun : « Indépendant »), `avatar` (initiales), `biographie` d'une phrase, factuelle, `programme` (statut, `url`, `date` de publication si la source la donne, `annonce` si une date de sortie est annoncée).
4. Photo : chercher sur Wikimedia Commons (licence CC0, CC BY ou CC BY-SA), garder le fichier exact, recadrer avec `scripts/crop-portrait.py` (carré 512 px centré sur le visage) vers `assets/images/candidates/<id>.jpg`, puis vérifier le résultat à l'œil ; l'ajouter à `src/constants/candidate-images.ts` et créditer dans `src/constants/credits.ts`. Pas de photo libre : initiales.
5. Créer `data/candidats/<id>.csv` (section suivante).

## Ajouter des propositions

`data/candidats/<candidat-id>.csv`, en-tête :

```
id,thematique_id,sujet_id,titre,description,source_url,date_declaration,type_source,contexte
```

- `id` : `prop-<initiales>-<n>` (ex. `prop-mt-7`), jamais réutilisé ; une mesure remplacée ou changée au fond prend un nouvel `id` (CONTRIBUTING, règle 17).
- `thematique_id` : un id de `data/thematiques.json`.
- `sujet_id` : un id de `data/sujets.json` (section « Rattacher une question à son sujet »).
- `titre` : la mesure, courte et neutre.
- `description` : citation exacte « … », coupures `[...]`.
- `source_url` : le document précis ; `date_declaration` : `AAAA-MM-JJ` ou vide si la source n'est pas datée.
- `type_source` : `programme_2027` (programme, site, livret, tract ou manifeste de campagne 2027), `programme_anterieur` (programme 2017, 2022 ou 2024), `prise_de_position` (interview, discours, article, communiqué, réseau social, acte de ministre).
- `contexte` : type de document et circonstance (et page), puis les précisions utiles de la mesure (chiffres, modalités, exceptions), tirées de la source ; 250 caractères environ.
- Anonymat : ni nom du candidat ou du parti, ni slogan de campagne dans `titre`, `description` et `contexte` (lus pendant le vote à l'aveugle). Couper le nom de la citation avec `[...]`.
- Sigles : titre et question en clair (sigle seulement du quotidien, TVA, SMIC, RSA, SNCF, RATP, EDF, IVG, ou entre parenthèses après sa forme claire) ; chaque sigle des textes lus à l'aveugle est dans `data/glossaire.json` (le build bloque sinon).
- Viser le même nombre de propositions par candidat (8 aujourd'hui, un thème différent par proposition autant que possible), en choisissant des mesures centrales du programme plutôt que des marginales.
- Les numéros `P-xxx` sont attribués par le build : ne pas les écrire.

## Ajouter une loi ou un scrutin

`data/lois.json`, un objet :

- `id` : `<sujet>-<annee>` ; `thematiqueId` ; `nature` (`projet_loi`, `proposition_loi`, `motion_censure`, `declaration_gouvernement`, `resolution`, `texte_europeen`) ; `chambre` (`assemblee_nationale`, `senat`, `parlement_europeen`) ; `dateVote` ; `statut` (`adoptee`, `rejetee`, `en_cours`) ; `titre` ; `question` (posée à l'aveugle, sans nom de candidat, de parti ni de loi éponyme, sans résultat ; formulée de façon directe et affirmative, sans double négation ni tournure de rejet procédural comme « Rejet de... » : répondre « Pour » doit signifier sans ambiguïté être favorable à la mesure sur le fond, quitte à normaliser si le scrutin officiel était une motion de rejet) ; `enjeu` (ce que fait le texte, sans nom ni résultat) ; `resume` factuel ; `sourceOfficielleUrl` = la page du scrutin.
- `votes` : une entrée par candidat concerné, `position` (`pour`, `contre`, `abstention`), `typeVote` (`individuel` si le candidat a voté lui-même, sinon `groupe_parti` : majorité du groupe où siègent les élus de son parti (aucun si c'est le groupe du parti d'un autre candidat en lice), sa délégation française au Parlement européen, avec `groupe` et `groupeNom` à la date ; égalité : vote retiré), `explication` factuelle, `sourceUrl` du même scrutin.
- Choisir des scrutins publics à résultats nominatifs, sur des sujets des thèmes de l'app, qui concernent plusieurs candidats.

## Ajouter un enjeu commun

Une question neutre qui réunit des propositions de plusieurs candidats (`data/enjeux.json`).

1. `npm run build:data`, puis `npm run find:enjeux` (option `--seuil=0.2` pour élargir) : le rapport `docs/enjeux-candidats.md` liste par thème les groupes de propositions proches ou opposées. Un tri à relire, jamais une décision.
2. Garder un groupe seulement si chaque proposition porte la même idée (« pour ») ou dit explicitement l'inverse (« contre » : supprimer, quitter, démanteler). Ne rien déduire d'un silence. Une proposition qui mêle deux idées reste seule tant qu'elle n'est pas réécrite sur une.
3. Même idée chez au moins 2 candidats : créer la question commune ; idée différente : écrire la raison dans `questions-distinctes.json`. Donner la liste à Danny dans le compte rendu.
4. Écrire l'objet : `id` (kebab-case), `thematiqueId` (celui de toutes ses propositions), `question` (130 caractères au plus, anonyme, formulée comme le changement que propose le plus de candidats), `enjeu` (ce que tranche la question, 220 caractères au plus, sans chiffre propre à un candidat), `positions` : `{ "propositionId": "prop-…", "sens": "pour" | "contre" }`, au moins 2 candidats différents, une position par candidat.
5. Une proposition n'est que dans un enjeu ; les numéros `E-xx` sont attribués par le build.

## Rattacher une question à son sujet

Toute question posée porte l'id de son sujet (`data/sujets.json`, onglet « Contexte » ; CONTRIBUTING, règle 15) : `sujet_id` dans le CSV (vide pour une proposition d'une question commune, qui prend celui de la question), `sujetId` dans `lois.json` et `enjeux.json`. Une nouvelle question reprend un sujet existant ; sinon, on crée le sujet.

- `titre` (60 caractères au plus), `aujourdhui` (faits datés et chiffrés, 300 au plus), `enDebat` (options sans nom, symétriques, 300 au plus), `aJour`, 1 à 3 `liens` neutres (vie-publique.fr, service-public.gouv.fr, Wikipédia, INSEE, sites officiels) qui contiennent chaque fait de `aujourdhui`.
- Ni l'auteur d'une proposition ni le résultat d'un scrutin du sujet ; un lien qui les donne porte `"aveugle": false`, et il en reste au moins un sans.
- Chaque fait est lu dans sa source avant d'être écrit.

## Terminer

1. `npm run build:data:strict`, puis `npm run check`.
2. Lancer `verifier-donnees` sur ce qui a été ajouté, qui se termine par `npm run valider -- <id>... --par claude --note "confirmée : source, page, ce qui a été vérifié"` (la note datée rejoint l'historique de l'élément).
3. `node .claude/skills/verifier-donnees/scripts/sync-docs.mjs --fix` : remet d'aplomb, depuis `data/`, le tableau des candidats du README et les chiffres du README et de `PRODUCT.md`. Un « motif introuvable » : la phrase a été reformulée, corriger à la main et adapter le motif du script.
