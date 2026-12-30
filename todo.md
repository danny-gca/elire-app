# Todolist

## Candidats

- Jean Lassalle : l'ajouter dès qu'il déclare lui-même sa candidature, citation datée à l'appui ; un journaliste qui le dit candidat ne suffit pas.
- Christian Collovati (0 proposition) : son programme n'est que sur la page d'accueil de son site ; l'ajouter dès qu'une page précise, un document ou une citation de presse existe.
- Compléter jusqu'à 8 propositions quand une source précise existe : Augustin Billetdoux (5, seule source : sa vidéo LinkedIn), Joël Chevé (7). Benoit Mathieu et Manolo Mlekuz (3) ne portent que des mesures institutionnelles.
- Alliance de candidats citoyens (Mlekuz, Mathieu, Legendre, Thibaut Damien, collectif La Démocratie Nouvelle) : pas encore de candidat commun ([RTL, 22/12](https://www.rtl.fr/actu/politique/on-n-a-pas-encore-determine-qui-sera-sur-le-bulletin-cinq-candidats-a-la-presidentielle-unissent-leurs-forces-pour-decrocher-les-500-parrainages-7900710086)). Une fois choisi, passer en `retrait` ceux qui se rallient.
- Teddy Riner (3 propositions) : relire l'entretien à [Martinique La 1ère](https://la1ere.franceinfo.fr/martinique/teddy-riner-en-martinique-vie-chere-securite-jeunesse-le-candidat-a-l-election-presidentielle-detaille-son-programme-1771433.html) (28/12), cité entre guillemets : prix fixes négociés par le préfet, argent du narcotrafic, formations outre-mer ; choisir lesquelles ajouter. La page d'accueil de riner2027.fr ne compte pas comme source.
- Éric Zemmour : remplacer prop-ez-7 et prop-ez-8 (programme 2022) par des priorités 2027 (« 100 000 places de prison en 24 mois », « Supprimer l'AME »), sans casser les questions communes `nouveaux-reacteurs` et `budget-defense`.
- Question commune à trancher : droits de succession, prop-ez-12 (« la fin des droits de succession ») et la proposition 9 de Dominique de Villepin, non reprise (« En exonérant jusqu’à un million d’euros les successions en ligne directe »).
- Francis Lalanne (0 proposition) : lire à la main dieudolalanne2027.com/programme (domaine refusé par l'extension).

## Calendrier

Les dates annoncées sont aussi dans `data/candidats.json` (`programme.annonce`) : le build les rappelle une fois passées.

- Le 1er de chaque mois (prochaine : 2027-01-01) : `npm run a-verifier`, programmes publiés, `check-links.mjs`, `check-votes.mjs`.
- Janvier 2027 : programme complet de Raphaël Glucksmann ([Euronews](https://fr.euronews.com/2026/12/06/presidentielle-2027-raphael-glucksmann-joue-gros-pour-son-premier-grand-meeting)) : revoir ses propositions.
- 2026-12-13 : vote des adhérents écologistes sur l'accord avec La France insoumise ([France 24](https://www.france24.com/fr/france/20261201-presidentielle-2027-accord-la-france-insoumise-les-ecologistes-doutes-concessions-jean-luc-melenchon-personnellement-engage-marine-tondelier)). Si oui : `retrait` de Marine Tondelier (`soutienId` : jean-luc-melenchon), puis voir si Delphine Batho prend des votes du groupe écologiste (CONTRIBUTING, règle 11).
- 2027-03-04 : audience de la Cour de cassation sur le pourvoi de Marine Le Pen, arrêt attendu avant le premier tour ([Le Club des juristes](https://www.leclubdesjuristes.com/en-bref/presidentielle-2027-la-cour-de-cassation-rejette-les-onze-qpc-de-marine-le-pen-19121/)).
- Fin 2026 : déclaration formelle de Xavier Bertrand (« d'ici la fin de l'année », LCP) : mettre à jour sa candidature.
- Janvier 2027 : décision de François Hollande (« attendre janvier », LCP).
- Sans date : programme 2027 de l'UPR (François Asselineau), « sera publié prochainement ».
- Fin janvier 2027 : décret de convocation, puis ouverture des parrainages le lendemain ([info.gouv.fr](https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles)) ; suivre les parrainages validés avec le skill `suivi-candidats`.
- 2027-03-05 à 18 h : clôture des parrainages ([Toute l'Europe](https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-calendrier-dates-inscription-candidats-vote/)).
- Après la clôture, courant mars 2027 : liste officielle du Conseil constitutionnel : passer les retenus en `officielle`, les autres en `retrait`. Premier tour le 2027-04-11, second le 2027-04-25 ([info.gouv.fr](https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles)).
- 2027-05-10 : relire les sujets (`data/sujets.json`), 180 jours après leur relecture du 2026-11-11 ; le build le rappelle.
- À chaque programme 2027 publié : remplacer les propositions plus anciennes, revérifier les sources, dater le `contexte`.

## Fonctionnalités à réfléchir

- Décompte jusqu'au premier tour (2027-04-11 ; le samedi 10 dans une partie de l'outre-mer, [info.gouv.fr](https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles)) : où l'afficher, et quoi montrer entre les deux tours puis après.
- Page « Voter » pratique : donner procuration ([maprocuration.gouv.fr](https://www.maprocuration.gouv.fr/)), vérifier son inscription, trouver son bureau de vote ; liens officiels seulement.

## Outillage

- Premier passage de Prettier sur tout le code (`npm run format`, environ 120 fichiers) : dans un commit à part, sans autre modification en cours.

## Portraits

- Portraits libres manquants (initiales en attendant) : Antoine Mikolajczak, Mira Markovic (nom d'usage « Douchka Markovic »), Selma Labib, Sylvain Durif, Benoit Mathieu, Augustin Billetdoux, Joël Chevé, Christian Collovati, Jean-François Legendre, Manolo Mlekuz, Serge Tinland.
- Erwan Rohou : utiliser [File:Erwan-rohou-2026.jpg](https://commons.wikimedia.org/wiki/File:Erwan-rohou-2026.jpg) (CC0) une fois la permission confirmée sur Commons (bandeau « Do not reuse (yet)! »).
- Clara Egger : [File:Clara_Egger.jpg](https://commons.wikimedia.org/wiki/File:Clara_Egger.jpg) est une capture marquée « Copyright PDATV » ; ne l'utiliser que si la licence est confirmée, sinon demander un portrait libre au parti.
- Écrire à chaque équipe pour un portrait sous CC BY 4.0, idéalement déposé sur Wikimedia Commons, puis l'ajouter dans `assets/images/candidates/` et `src/constants/credits.ts`. Contacts : Équinoxe contact@parti-equinoxe.fr (photos du site créditées « Photographe : Jody Priour ») ; Parti animaliste contact@parti-animaliste.fr ; NPA-Révolutionnaires, formulaire npa-revolutionnaires.org/contact ; Sylvain Durif, formulaire durif2027.com/contact. Message type :
  > Bonjour, je développe élire, une application gratuite et neutre de comparaison des candidats à la présidentielle 2027. Chaque candidat y figure avec un portrait sous licence libre, crédité. Pourriez-vous nous fournir un portrait de [Prénom Nom] sous licence CC BY 4.0, avec le nom du photographe à créditer (le plus simple : le publier sur Wikimedia Commons) ? Sans photo libre, la candidate apparaît avec ses initiales, comme tout candidat dans ce cas. Merci.

## Aspects légaux

- Relecture des mentions légales et de la page Méthode et corrections par un avocat.
