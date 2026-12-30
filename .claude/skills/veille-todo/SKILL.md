---
name: veille-todo
description: Faire la veille d'élire depuis todo.md - lire le todo, chercher les nouvelles de chaque point sur le web puis dans Claude in Chrome (Brave, ouvert s'il est fermé), en rendre compte, puis mettre à jour ou retirer les lignes du todo. À utiliser quand Danny demande « quelles sont les news ? », « fais la veille », « mets le todo à jour », ou quand une date du calendrier est passée.
---

# Veille du todo

Le todo (`todo.md`, à la racine) ne garde que ce qui reste à faire. Une veille se termine toujours par sa mise à jour.

## 1. Lire le todo

- Lire `todo.md` et noter la date du jour.
- Partir aussi de la dernière issue « Veille du … » (GitHub Action `veille.yml`, chaque lundi) : ses pages modifiées et ses pages à vérifier à la main. En local : `node .claude/skills/veille-todo/scripts/veille-pages.mjs --sans-controles` (pages suivies : `data/` et `.claude/skills/veille-todo/pages.json`).
- À chercher : les points datés passés ou à 7 jours au plus, les points sans date (« au JJ/MM », « fin 2026 »), et les candidats déclarés depuis moins d'un mois ou avec moins de 8 propositions (`wc -l data/candidats/*.csv`), même absents du todo. Les points lointains (décret, liste officielle, relecture des sujets) : rien tant que leur date n'approche pas.
- Relire les données concernées avant de chercher (`data/candidats/<id>.csv`, `data/candidats.json`), pour savoir ce qui serait nouveau.

## 2. Chercher les nouvelles

- WebSearch en mode `extended` (actualité récente), toutes les recherches du tour dans le même message ; une recherche « nouveaux candidats déclarés » à chaque veille.
- Source primaire d'abord (site du candidat ou du parti, PDF, communiqué), sinon presse qui cite entre guillemets. Un site agrégateur ou un résumé ne suffit pas à confirmer un fait.
- Lire les pages en entier avec l'agent `web-fetch` (plusieurs en parallèle) ; une page en 403 ou un site de parti : Claude in Chrome.
- Page lue en partie (l'agent signale une coupure) : son résumé de la suite ne vaut rien, la relire autrement (le 03/12, un résumé donnait Ruffin « maintient sa candidature », retiré le 21/11).

## 3. Claude in Chrome dans Brave

1. `pgrep -x brave` ; si rien : `setsid brave-browser >/dev/null 2>&1 < /dev/null & disown`, puis attendre que le processus apparaisse.
2. Charger les outils en un seul ToolSearch : `select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__get_page_text,mcp__claude-in-chrome__find,mcp__claude-in-chrome__read_page,mcp__claude-in-chrome__browser_batch,mcp__claude-in-chrome__tabs_close_mcp`.
3. `tabs_context_mcp` avec `createIfEmpty: true`, puis enchaîner `navigate` + `get_page_text` ou `find` dans `browser_batch`. Recherche interne d'un site WordPress : `https://<site>/?s=<nom>`.
4. Ne jamais contourner un anti-robot. Domaine refusé par l'extension : le noter comme piste non lue. Fermer les onglets ouverts à la fin.

## 4. Compte rendu à Danny

Par point du todo, une ligne : ce qui est nouveau (fait daté, source), ou « rien de neuf au JJ/MM ». Puis ce qui en découle pour les données. Liens des sources en fin de message.

## 5. Mettre à jour `todo.md`

Le todo ne garde que ce qui reste à faire : ni historique, ni constat (« rien de neuf au JJ/MM », « 0 erreur au 03/12 »), ni ce qui a été fait. Le compte rendu est pour Danny, pas pour le todo.

- Fait et vérifié à 100 %, plus rien à faire : retirer la ligne.
- Rien de neuf : laisser la ligne telle quelle.
- Du nouveau, mais une action reste (proposition à relire, page à lire) : réécrire la ligne avec seulement l'action qui reste.
- Nouvelle date annoncée : ligne datée à sa place chronologique ; si c'est une sortie de programme, aussi `programme.annonce` (`date`, `sourceUrl`) dans `data/candidats.json` (le build la rappelle une fois passée).
- Garder le style du fichier : une ligne par point, phrases courtes, source en lien.

## 6. Données

Rien n'est écrit dans `data/` sans citation exacte lue dans la source. Ajouter, remplacer ou retirer une proposition se tranche par la règle, la même pour tous (CONTRIBUTING, règles 17 et 18), sans question à Danny : appliquer avec `collecter-donnees` et `verifier-donnees`, puis lui en rendre compte. Ne lui demander que ce qu'aucune règle ne tranche.

À chaque veille, même sans changement de données : `node .claude/skills/verifier-donnees/scripts/sync-docs.mjs --fix` (README et `PRODUCT.md` recalculés depuis `data/`), et signaler à Danny ce qu'il a corrigé.
