# Todolist

## Calendrier

Les dates annoncées sont aussi dans `data/candidats.json` (`programme.annonce`) : le build les rappelle une fois passées.

- Le 1er de chaque mois (prochaine : 2026-12-01) : revue des 27 candidats : `npm run a-verifier` (candidats périmés après 30 jours), programmes publiés, liens morts avec `check-links.mjs`, votes avec `check-votes.mjs`.
- 2026-11-17 : réforme des retraites de Marine Le Pen présentée en conférence de presse ([France 24](https://www.france24.com/fr/france/20261117-france-presidentielle-2027-reforme-des-retraites-marine-le-pen-depart-a-60-ou-62-ans-capitalisation-conditions-durcies)) : prop-mlp-9 reste exacte (60 ans et 40 annuités avant 20 ans, 62 ans et 42 dès 23 ans), mais son contexte dit encore « annoncée pour le 17 novembre ». À trancher : son contexte, et le pilier de capitalisation obligatoire (nouvelle mesure). Dossier de presse du RN pas en ligne au 17/11.
- 2026-11-18 : contre-budget 2027 présenté par le parti d'Antoine Mikolajczak, 18 h 30 à Ivry-sur-Seine ([page](https://parti-equinoxe.fr/programme-2027/), « À venir » au 17/11).
- 2026-11-21 : meeting de lancement d'Éric Zemmour au Zénith de Toulon : relire ses propositions.
- 2026-12-06 : meeting de lancement de Raphaël Glucksmann : chercher la suite de son livret (seule la « Première partie », écologie, est en ligne au 17/11). Piste non lue : lien « Simulateur de salaire » (monsalaire.glucks2027.fr) dans le menu du site.
- Sans date : programme de l'UPR « en cours d'élaboration » (François Asselineau, 3 mesures sourcées en 2026, le reste en 2022 ; toujours rien sur upr.fr/notre-programme au 17/11).
- Sans date : orientations de Teddy Riner « dévoilées prochainement » ([LCP](https://lcp.fr/actualites/retraites-salaires-securite-que-propose-teddy-riner-pour-la-presidentielle-444935), 10/11) ; 3 propositions dans l'app, pas de site de campagne ni de nouvelle mesure au 17/11.
- 2026-12-13 : vote des adhérents écologistes (10 au 13 décembre) sur la candidature de Marine Tondelier ou le soutien à un autre candidat ([Public Sénat](https://www.publicsenat.fr/actualites/politique/presidentielle-2027-personne-ne-gagnera-seul-assure-marine-tondelier)).
- Fin 2026 : déclaration formelle annoncée par Xavier Bertrand (« à la fin de l'année ») ; décision de Jean Lassalle annoncée « à l'automne » (pas candidat déclaré au 17/11, il cherche ses 500 parrainages). Rien de neuf pour les deux au 17/11.
- 2027-02-07 au plus tard : décret de convocation, puis ouverture des parrainages ; clôture le 2027-03-12 à 18 h ([Toute l'Europe](https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-calendrier-dates-inscription-candidats-vote/)).
- Avant le premier tour : arrêt de la Cour de cassation sur le pourvoi de Marine Le Pen (éligible depuis l'arrêt d'appel du 2026-07-07).
- 2027-05-10 : relire les 74 sujets (`data/sujets.json`), 180 jours après leur relecture du 2026-11-11 ; le build le rappelle.
- 2027-03-16 (au plus tard le 26) : liste officielle du Conseil constitutionnel. Passer chaque candidat retenu en statut officiel, retirer les autres. Premier tour le 2027-04-18, second le 2027-05-02.
- Les autres : dès la publication de leur programme 2027, mettre à jour de la même façon (propositions ajoutées ou remplacées, sources revérifiées, `contexte` daté).

## Portraits

- Portraits libres manquants (l'app affiche les initiales en attendant) : Antoine Mikolajczak, Mira Markovic (nom d'usage « Douchka Markovic »), Selma Labib, Sylvain Durif. Recherche du 2026-11-11 sur Commons et Wikidata : rien pour Mikolajczak et Markovic ; pour Labib, une bannière de 395 × 141 px d'auteur inconnu prise sur le site du parti (licence non prouvée) ; pour Durif, une capture YouTube de 2013 sous CC BY mais visée par une demande de suppression où il la dit diffamatoire, et deux photos à la flûte à la licence douteuse.
- Écrire à chaque équipe pour un portrait sous CC BY 4.0, idéalement déposé sur Wikimedia Commons, puis l'ajouter dans `assets/images/candidates/` et `src/constants/credits.ts`. Contacts : Équinoxe contact@parti-equinoxe.fr (photos du site créditées « Photographe : Jody Priour ») ; Parti animaliste contact@parti-animaliste.fr ; NPA-Révolutionnaires, formulaire npa-revolutionnaires.org/contact ; Sylvain Durif, formulaire durif2027.com/contact. Message type :
  > Bonjour, je développe élire, une application gratuite et neutre de comparaison des candidats à la présidentielle 2027. Chaque candidat y figure avec un portrait sous licence libre, crédité. Pourriez-vous nous fournir un portrait de [Prénom Nom] sous licence CC BY 4.0, avec le nom du photographe à créditer (le plus simple : le publier sur Wikimedia Commons) ? Sans photo libre, la candidate apparaît avec ses initiales, comme tout candidat dans ce cas. Merci.

## Aspects légaux

- Relecture des mentions légales et de la page Méthode et corrections par un avocat
