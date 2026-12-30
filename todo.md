# Todolist

## À surveiller

- Clara Egger : retrait possible si un candidat remplit les quatre conditions de son parti ([Solution Démocratique](https://solutiondemocratique.fr/a-quelle-condition-nous-sommes-pret-a-retirer-notre-candidature-a-la-presidentielle/)).
- Florian Philippot : primaire souverainiste proposée début janvier 2027, sans date confirmée ([Les Patriotes](https://les-patriotes.fr/appel-primaire-souverainiste/)).
- David Lisnard : programme officiel à venir, [lisnard2027.fr](https://www.lisnard2027.fr/) encore vide ; repasser alors en `complet`.
- Gabriel Attal : résultat du vote des adhérents de Renaissance (passer en `investie`) et fin de la mention « en construction » sur [son programme](https://attalpresident.fr/programme) (passer en `complet`).
- Édouard Philippe : mesures culture, sport et institutions annoncées sans date ; réunion publique à Arras le 2027-01-24.
- Marine Le Pen : dès qu'un document 2027 parle d'énergie, remplacer sa proposition sur les éoliennes (programme 2022).
- Bruno Retailleau : thèmes Justice et Sécurité encore « à venir » sur [son projet](https://www.avecretailleau.fr/projet) ; relire alors prop-br-13 et prop-br-14.
- Alliance de candidats citoyens (Mlekuz, Mathieu, Legendre, Damien, collectif La Démocratie Nouvelle) : candidature commune désignée d'ici la mi-janvier 2027 ([communiqué du 22/12](https://benoitmathieu2027.fr/presse/communiques/2026-12-22-presidentielle-2027-cinq-candidatures-citoyennes-s-alli-403c5db0.pdf)) ; passer alors en `retrait` ceux qui se rallient.
- Alexandre Juving-Brunet : programme promis la première semaine de janvier 2027 ([son site](https://ajb2027.fr/)) ; aucune proposition pour l'instant.
- Jean Lassalle : programme 2027 à venir, il remplacera ses 8 propositions de 2022.
- Fiches à moins de 8 propositions, à compléter quand une source précise paraît : Teddy Riner (6), Augustin Billetdoux (5), Martin Dupuy (5), Emmanuel Dubuisson (4), Benoit Mathieu (3), Manolo Mlekuz (3), Thibaut Damien (2), Pierre Legrand (1), Christian Collovati (0), Philippe Petit (0), Sylvain Durif (0).

## À vérifier

- Site de l'Assemblée nationale piraté le 2026-12-30 (« Defaced by 0xRuby » sur toutes les pages testées) : à son retour, lancer `check-votes.mjs` et `check-links.mjs`, et relire les 22 votes de groupe ajoutés à Delphine Batho.
- Loi `contribution-budget-europeen-2027` : décision n° 2026-919 DC du Conseil constitutionnel, annoncée pour le 2026-12-30, puis promulgation.
- Candidatures sans date trouvée : Sébastien Bonnal, Alain Mourguy.

## Calendrier

Les dates annoncées sont aussi dans `data/candidats.json` (`programme.annonce`) : le build les rappelle une fois passées.

- Le 1er de chaque mois (prochaine : 2027-01-01) : `npm run a-verifier`, programmes publiés, `check-links.mjs`, `check-votes.mjs`.
- Janvier 2027 : programmes complets de Natacha Polony ([son site](https://www.npolony.fr/projet/mesures)) et de Raphaël Glucksmann (école, SMIC à 1 700 euros net ; [Euronews](https://fr.euronews.com/2026/12/06/presidentielle-2027-raphael-glucksmann-joue-gros-pour-son-premier-grand-meeting)) : revoir leurs propositions.
- 2027-03-04 : audience de la Cour de cassation sur le pourvoi de Marine Le Pen, arrêt attendu avant le premier tour ([Le Club des juristes](https://www.leclubdesjuristes.com/en-bref/presidentielle-2027-la-cour-de-cassation-rejette-les-onze-qpc-de-marine-le-pen-19121/)).
- Janvier 2027 : déclaration formelle de Xavier Bertrand ([La Voix du Nord, 07/12, reprise par Nous France](https://www.nousfrance.fr/2026/12/etre-le-candidat-de-plus-aujourdhui-ce-serait-une-erreur-pourquoi-xavier-bertrand-attend-son-heure-pour-se-declarer-a-la-presidentielle-la-voix-du-nord/)) : mettre à jour sa candidature.
- Janvier 2027 : décision de François Hollande (« attendre janvier », LCP).
- Sans date : programme 2027 de l'UPR (François Asselineau), « sera publié prochainement ».
- Fin janvier 2027 : décret de convocation, puis ouverture des parrainages le lendemain ([info.gouv.fr](https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles)) ; suivre les parrainages validés avec le skill `suivi-candidats`.
- 2027-03-05 à 18 h : clôture des parrainages ([Toute l'Europe](https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-calendrier-dates-inscription-candidats-vote/)).
- Après la clôture, courant mars 2027 : liste officielle du Conseil constitutionnel : passer les retenus en `officielle`, les autres en `retrait`. Premier tour le 2027-04-11, second le 2027-04-25 ([info.gouv.fr](https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles)).
- 2027-05-10 : relire les sujets (`data/sujets.json`), 180 jours après leur relecture du 2026-11-11 ; le build le rappelle.
- À chaque programme 2027 publié : remplacer les propositions plus anciennes, revérifier les sources, dater le `contexte`.

## Portraits

- Benoit Mathieu : déposer sur Wikimedia Commons un des deux portraits d'Oscar Chuberre (CC BY 4.0, [espace presse](https://benoitmathieu2027.fr/espace-presse)), puis l'ajouter.
- Autres candidats ajoutés le 2026-12-30 : chercher un portrait libre pour chacun.
- Portraits libres manquants (initiales en attendant) : Antoine Mikolajczak, Mira Markovic (nom d'usage « Douchka Markovic »), Selma Labib, Sylvain Durif, Benoit Mathieu, Augustin Billetdoux, Joël Chevé, Christian Collovati, Jean-François Legendre, Manolo Mlekuz, Serge Tinland.
- Clara Egger : [File:Clara_Egger.jpg](https://commons.wikimedia.org/wiki/File:Clara_Egger.jpg) est une capture marquée « Copyright PDATV » ; ne l'utiliser que si la licence est confirmée, sinon demander un portrait libre au parti.
- Écrire à chaque équipe pour un portrait sous CC BY 4.0, idéalement déposé sur Wikimedia Commons, puis l'ajouter dans `assets/images/candidates/` et `src/constants/credits.ts`. Contacts : Équinoxe contact@parti-equinoxe.fr (photos du site créditées « Photographe : Jody Priour ») ; Parti animaliste contact@parti-animaliste.fr ; NPA-Révolutionnaires, formulaire npa-revolutionnaires.org/contact ; Sylvain Durif, formulaire durif2027.com/contact. Message type :
  > Bonjour, je développe élire, une application gratuite et neutre de comparaison des candidats à la présidentielle 2027. Chaque candidat y figure avec un portrait sous licence libre, crédité. Pourriez-vous nous fournir un portrait de [Prénom Nom] sous licence CC BY 4.0, avec le nom du photographe à créditer (le plus simple : le publier sur Wikimedia Commons) ? Sans photo libre, la candidate apparaît avec ses initiales, comme tout candidat dans ce cas. Merci.

## Aspects légaux

- Relecture des mentions légales et de la page Méthode et corrections par un avocat.
