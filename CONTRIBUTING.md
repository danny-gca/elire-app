# Contribuer à élire

Merci de votre aide. élire vit de deux choses : des données exactes et une neutralité stricte. Toute contribution est relue sur ces deux points.

En participant, vous acceptez le [code de conduite](CODE_OF_CONDUCT.md).

## Signaler une erreur

Le plus utile, et sans écrire de code.

- Dans l'app : « Signaler une erreur » sur une proposition ou une loi ouvre un ticket pré-rempli avec son numéro (`P-1531`, `L-28`).
- Sur GitHub : [nouveau ticket « Erreur dans les données »](../../issues/new?template=erreur-donnees.yml).

Donnez la source correcte si vous l'avez : un document précis, pas une page d'accueil.

## Données

Les données éditoriales sont dans `data/`, éditées à la main. `src/data/dataset.json` est généré : ne le modifiez jamais directement.

| Fichier | Contenu |
|---|---|
| `data/candidats/<candidat-id>.csv` | Propositions d'un candidat : `id, thematique_id, sujet_id, titre, description, source_url, date_declaration, type_source, contexte` |
| `data/lois.json` | Scrutins et position de chaque candidat ; `question` et `enjeu` sont lus pendant le vote à l'aveugle (sans nom ni résultat, « Pour » = la position « pour » du scrutin) |
| `data/enjeux.json` | Questions communes : une `question` neutre (et son `enjeu`) qui réunit des propositions de plusieurs candidats, chacune `pour` ou `contre` ; procédure dans le skill `collecter-donnees` |
| `data/glossaire.json` | Sigles des textes lus à l'aveugle : `sigle`, `forme` développée, `definition` d'une phrase (affichés dans « En savoir plus ») |
| `data/candidats.json`, `partis.json`, `thematiques.json` | Référentiels |
| `data/sujets.json` | Un sujet par entrée (onglet « Contexte ») : `titre`, `aujourdhui`, `enDebat`, `aJour`, `liens` ; chaque question y renvoie par son `sujet_id` ou `sujetId` (règle 15) |
| `data/questions-distinctes.json` | Paires de questions proches relues et gardées, avec leur raison (règle 14) |
| `data/refs.json` | Numéros stables, géré par le build : ne pas éditer |

### Règles de sourçage

1. **Une source précise** : le programme, le discours ou le scrutin qui contient la mesure. Une page d'accueil est refusée.
2. **Description = citation exacte** entre « », copiée de la source.
3. **Titre = reformulation neutre et courte** de la mesure, sans commentaire, sans adjectif qui juge.
4. **Contexte** = type de document et circonstance, puis les précisions de la mesure absentes du titre (chiffres, modalités, exceptions). Uniquement des faits tirés de la source, 250 caractères environ, sans répéter la date.
5. **Anonymat** : titre, description et contexte sont lus pendant le vote à l'aveugle. Aucun nom de candidat, de parti ou de slogan de campagne : on coupe le nom de la citation avec `[...]` et on décrit le document sans le nommer par son auteur (« Programme 2027, p. 24 », « Interview rapportée par Public Sénat »).
6. **Titre fidèle** : le titre résume la citation sans la déformer, sans rien ajouter ni retirer (chiffre, portée, condition). La page « Méthode et corrections » le promet.
7. **Simple et court** : un titre d'une idée (environ 90 caractères) ; une citation de moins de 200 caractères environ.
8. **Sigles** : un titre ou une question s'écrit en clair ; un sigle n'y reste que s'il est du quotidien (TVA, SMIC, RSA, SNCF, RATP, EDF, IVG) ou entre parenthèses après sa forme claire (« l'Alliance atlantique (OTAN) »). Tout sigle des textes lus à l'aveugle (titre, description, contexte, question, enjeu) doit figurer dans `data/glossaire.json` (sigle, forme développée, une phrase) : il s'affiche dans « En savoir plus ». Le build bloque sinon.
9. **Type de source** (`type_source`) : `programme_2027` (programme, site, livret, tract ou manifeste de campagne 2027), `programme_anterieur` (programme d'une élection passée : 2017, 2022, 2024), `prise_de_position` (interview, discours, article, communiqué, réseau social, ou acte de ministre comme une circulaire). Affiché dans « En savoir plus » et le détail : il ne pèse pas dans le score.
10. **Enjeux communs** : une proposition n'entre dans un enjeu que si elle porte la même idée (`pour`) ou dit explicitement l'inverse (`contre` : supprimer, quitter, démanteler) ; un silence n'est jamais une position. Une proposition dans un enjeu au plus, au moins 2 candidats, une position par candidat, le thème de l'enjeu pour toutes. Le build bloque sinon.
11. **Votes au Parlement** : `individuel` seulement si le candidat a voté lui-même ; sinon `groupe_parti` : la position majoritaire du groupe où siègent les élus de son parti dans cette chambre (au Parlement européen, sa délégation française, pas tout le groupe européen), avec le groupe (`groupe`, `groupeNom`). Pas de vote de groupe si ce groupe est celui du parti d'un autre candidat en lice (pas retiré) : le candidat ne garde que ses votes personnels. Égalité ou pas de majorité nette, ou aucun élu : le vote est retiré.
12. **Questions directes et sans double négation** : toute question posée à l'aveugle (`lois.json`, `enjeux.json`) doit être formulée de façon directe et affirmative sur le fond. Interdiction stricte des tournures de rejet procédural (ex: « Rejet de... ») et des doubles négations où voter « Contre » reviendrait à être favorable à la mesure. Voter « Pour » doit signifier sans ambiguïté soutenir la mesure. Si le scrutin parlementaire officiel était une motion de rejet, la question et les positions des candidats doivent être normalisées sur le fond.
13. **Lisible d'un coup d'œil** : un titre de proposition et une question commune font au moins 8 mots, une question de scrutin au moins 10 (`MIN_WORDS` dans `src/lib/wording.ts`). On doit y lire le sens du changement (plus, moins, plus tard, à qui) sans ouvrir les tiroirs : « Reculer l'âge de départ à la retraite » ne dit ni dans quel sens ni pour qui. Le build le signale, et bloque en `--strict`. On vérifie aussi, sans jamais dépasser la source (règle 6) :
    - **où et qui** : le titre dit qui agit et sur quel périmètre (« en France », « chaque école », « l'État ») quand ce n'est pas évident ;
    - **l'ampleur** : un chiffre a sa base (net ou brut, par mois, d'ici quand, « jusqu'à ») ; si la source ne la donne pas, le contexte le dit (« le dépliant ne dit pas si les 500 euros sont nets ou bruts ») ;
    - **le mot seul** : un terme métier (nasse, décote, peine plancher) est dit en clair ou ajouté à `data/mots.json` ;
    - **le contexte** donne les modalités absentes du titre, pas seulement la page ;
    - **l'enjeu** d'un scrutin dit ce que le texte change concrètement (chiffres, et ce qu'il ajoute à un texte voisin déjà voté), pas seulement son nom.

    Le build signale aussi les « Précisions » maigres : moins de la moitié de la médiane de leur type (`src/lib/contexte.ts`).14. **Une question une seule fois** : deux questions du paquet (proposition seule, question commune, scrutin) qui se lisent comme la même donnent le sentiment d'y avoir déjà répondu. Le build signale les paires trop proches (`src/lib/doublons.ts`) : on les regroupe dans une question commune, on réécrit l'une pour dire ce qui la distingue, ou on retire la moins utile. Une paire relue et gardée va dans `data/questions-distinctes.json`, avec sa raison.
15. **Un contexte pour chaque question** : chaque question posée porte l'id de son sujet (`sujet_id` dans le CSV d'un candidat, `sujetId` dans `lois.json` et `enjeux.json`), comme son thème. Le sujet, dans `data/sujets.json`, est l'onglet « Contexte », partagé par toutes ses questions ; une proposition d'une question commune prend le sujet de la question (`sujet_id` vide). Un sujet : `aujourdhui`, des faits datés et chiffrés tirés de ses liens (au moins une année) ; `enDebat`, les options sans nom et symétriques ; 1 à 3 liens neutres qui en sont les sources, dont au moins un lisible pendant le vote ; `aJour` relu depuis moins de 180 jours (`src/lib/sujets-check.ts`). Il ne dit ni l'auteur d'une proposition ni le résultat d'un scrutin du sujet. Le build signale tout manque, et bloque en `--strict`.
16. **Validation (interne)** : chaque élément de `data/` porte sa dernière validation, jamais montrée dans l'app ni copiée dans `dataset.json` : colonnes `valide_le`, `valide_par`, `valide_empreinte`, `valide_note` des CSV, champ `validation` (`le`, `par`, `empreinte`, `note`) des JSON. `par` : `claude` (source lue, citation vérifiée) ou `danny` (relu et approuvé). L'empreinte du contenu (`src/lib/validation.ts`) rend la validation caduque dès que l'élément change. Un élément est à revoir s'il n'a jamais été validé, s'il a changé, ou s'il est périmé : proposition hors programme 2027 après 90 jours ou dès que le candidat publie un programme, scrutin en cours après 30 jours, candidat après 30, sujet après 180, parti après 365 ; jamais pour l'archive d'un candidat retiré (fiche, propositions, parti sans autre candidat en lice). `note` est l'historique des vérifications, la plus récente en tête (« AAAA-MM-JJ verdict : source, ce qui a été vérifié ou corrigé // précédentes ») : c'est le seul registre. `npm run a-verifier` dresse la liste des éléments à revoir (`docs/a-verifier.md`), `npm run valider` enregistre la validation et ajoute la note à l'historique ; ne jamais écrire ces champs à la main.
17. **Un numéro, une mesure** : un vote déjà posé reste attaché à l'`id` de la question. Si quelqu'un pouvait voter autrement sur le nouveau texte (montant, portée ou public changé, idée ajoutée ou retirée), la proposition ou la question prend un nouvel `id`, jamais utilisé : l'app efface alors l'ancien vote et repose la question. Simple reformulation de la même mesure : même `id`. À contrôler avant chaque PR avec `check-numeros.mjs` (skill `verifier-donnees`).
18. **Choix sans arbitrage** : la règle tranche, pareil pour tous. Un document de campagne 2027 remplace un texte plus ancien sur la même mesure ; une mesure qu'il contredit ou qui a disparu de sa source est remplacée ; une mesure récente absente d'un programme encore partiel reste. Pour compléter une fiche : 8 propositions, les thèmes absents d'abord, dans l'ordre du document. La notoriété d'un candidat ne compte pas.

### Entrée d'un candidat

- Chaque candidat a un `programme` dans `data/candidats.json` : `complet` (programme 2027 publié en entier), `partiel` (premières mesures, dépliant, site en cours) ou `aucun` ; `url` obligatoire sauf pour `aucun`, `date` seulement si la source la donne. Une publication annoncée à une date précise (programme complet, livret) va dans `annonce` (`date`, `sourceUrl` qui la cite) : une fois la date passée, le build la rappelle jusqu'à la mise à jour de `programme` et le retrait d'`annonce`.
- Un candidat entre quand sa candidature est **annoncée** (`annoncee` : annonce publique par la personne) ou **investie** (`investie` : vote ou décision officielle de son parti), avec une source datée. « Pressenti » ou « envisage » ne suffit pas. Elle devient `officielle` (date et lien de la liste) seulement quand le Conseil constitutionnel publie la liste des candidats, après validation des 500 parrainages ; avant, aucune candidature n'est officielle.
- S'il se retire, sa fiche reste en archive : `retrait` (`date`, `sourceUrl` qui cite le retrait, `soutienId` si la source dit qui il rejoint) dans `data/candidats.json`. Fiche, propositions et votes restent consultables, grisés au Classement sous « Candidatures retirées », mais ne sont plus posés dans Voter, comptés au Classement ni montrés sur les scrutins ; ses propositions sortent des questions communes. Son archive ne se périme plus (règle 16) : elle n'est relue que si on la modifie.
- Chaque nouveau candidat vise le même nombre de propositions que les autres. Sans aucune citation sourcée, il entre quand même, marqué « Aucune proposition sourcée » au Classement, jusqu'à sa première proposition.

### Neutralité

- Même traitement pour chaque candidat : même nombre de propositions visé, mêmes exigences de source.
- Pas d'ordre ni de mise en avant propre à un candidat ou un parti. Chaque parti a sa couleur (celle de son logo, dans `data/partis.json`), posée de la même façon pour tous et seulement sur son identité (anneau du portrait ; sur la fiche, bandeau et nom du parti) : jamais sur un score, un vote, ni pendant le vote à l'aveugle.
- Un fait vérifiable, jamais une opinion.

Après modification :

```bash
npm run build:data:strict   # valide les schémas, ids, références et apostrophes
node .claude/skills/verifier-donnees/scripts/check-sources.mjs --lois   # sources joignables, citations retrouvées
```

Les procédures complètes (ajout et vérification) sont dans `.claude/skills/collecter-donnees/` et `.claude/skills/verifier-donnees/`, lisibles aussi sans assistant IA.

## Code

```bash
npm install          # Node 22.18+
npx expo start       # serveur de dév (web, iOS, Android)
npm run check        # données + typecheck + lint + tests, à passer avant toute PR
```

- Expo SDK 57 : avant de toucher une API Expo, lisez la doc de cette version (voir `AGENTS.md`).
- Ajoutez une dépendance avec `npx expo install <package>` (version compatible avec le SDK), jamais `npm install <package>`.
- Mettez le SDK Expo à jour d'un bloc : `npx expo upgrade` pour changer de SDK, puis `npx expo install --fix` pour réaligner `expo-*`, `@expo/*`, React et React Native, et `npx expo-doctor` pour vérifier. Dependabot ne propose que les correctifs de ces paquets.
- La direction visuelle est décrite dans `DESIGN.md` : le jaune est réservé aux votes de l'utilisateur.
- Si le comportement change, mettez à jour `README.md` et `PRODUCT.md`.

## Commits et pull requests

- Messages au format [Conventional Commits](https://www.conventionalcommits.org/fr/v1.0.0/) : `type(zone): description`, en français, à l'impératif et sans point final.
  - `feat` : nouvelle fonction (`feat(classement): partager l'image`)
  - `fix` : correction (`fix(data): citation de P-1412`)
  - `docs`, `style`, `refactor`, `perf`, `test`, `ci`, `chore` (outillage, dépendances : `chore(deps): …`)
  - zone facultative : `data`, `voter`, `classement`, `lois`, `explorer`, `fiche`, `site`, `deps`...
  - changement cassant : `!` après le type (`feat(data)!: …`) et une ligne `BREAKING CHANGE:` dans le corps.
- Une PR = un sujet. Décrivez quoi et pourquoi en quelques phrases. Son titre suit le même format : il devient le commit de `main` à la fusion.
- Versions : [release-please](https://github.com/googleapis/release-please) en déduit la prochaine (`fix` : 1.0.**1**, `feat` : 1.**1**.0, `!` : **2**.0.0) et tient à jour une PR de release (`CHANGELOG.md`, `package.json`, `app.json`). La fusionner crée le tag `vX.Y.Z`, qui lance le build Android et son envoi en test fermé sur EAS.
- Les données et le code peuvent être dans des PR séparées : c'est plus simple à relire.

## Licences

En contribuant, vous acceptez que votre code soit publié sous [licence MIT](LICENSE) et vos données sous [CC BY-SA 4.0](data/LICENSE.md).
