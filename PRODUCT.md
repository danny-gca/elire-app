# Product

<!-- impeccable:product-schema 1 -->

## Platform

adaptive

## Users

Citoyens et électeurs français cherchant à s'informer et comparer objectivement les propositions et votes des candidats pour la présidentielle 2027.

## Product Purpose

Offrir une application citoyenne indépendante, neutre et 100% locale pour découvrir, évaluer et comparer les programmes politiques ainsi que les votes réels au Parlement, sans algorithme d'enfermement ni collecte de données privées.

## Positioning

Comparateur électoral 100% local-first (zéro compte, zéro serveur, zéro télémétrie), combinant vote à l'aveugle sur les propositions de campagne et vérification factuelle des votes effectifs au Parlement avec sources officielles.

## Operating Context

Consultation sur mobile et web. Sessions courtes de vote à l'aveugle (découverte anonymisée de mesures) et sessions approfondies d'analyse (fiches candidats, explorateur thématique, historique des votes législatifs).

## Capabilities and Constraints

- Fonctionnalités : vote à l'aveugle sur 4 niveaux (de « Pas du tout d'accord » à « Tout à fait d'accord ») ou « Je ne sais pas » (non compté), contexte et glossaire des sigles dans « En savoir plus », questions communes à plusieurs candidats (une note qui compte pour chacun, inversée pour qui propose l'inverse, détail sans nom après le vote), vote sur des scrutins réels (Contre, Abstention, Pour) comparé aux votes des candidats, score d'accord combiné par candidat en temps réel, fiches candidats (programme 2027 + votes au Parlement), modification d'un vote depuis partout (gomme), retour d'un cran sur la question précédente dans Voter (glisser la page, flèche gauche sur le web, retour Android ; un geste naturel, jamais présenté comme une astuce), partage d'une image au choix (classement, ou sans nom : avancée, thèmes, scrutins, débats tranchés), explorateur par thématique, catalogue des lois et scrutins parlementaires.
- Votes enregistrés uniquement sur l'appareil (expo-sqlite/kv-store en natif, localStorage sur le web), effaçables à tout moment.
- Contraintes techniques : Expo React Native (iOS, Android, Web), données publiques embarquées en JSON validé par Zod, Zustand, aucune requête tierce (polices libres auto-hébergées), thème clair obligatoire exclusif (aucun thème sombre).
- Neutralité républicaine absolue : anonymat des propositions en mode découverte, ordre de présentation mélangé, source et numéro stable pour chaque proposition et loi, rangs ex æquo départagés au hasard, couleurs d'échelle réservées aux votes de l'utilisateur ; la couleur d'un parti ne marque que son identité (anneau du portrait, en-tête de la fiche), jamais un score ni le vote à l'aveugle.

## Brand Commitments

- Nom : élire (Présidentielle 2027).
- Univers graphique : « le cahier annoté ». Papier blanc froid, encre, graphite, un surligneur jaune réservé aux avis de l'utilisateur. Le Classement prend la forme de panneaux électoraux identiques et numérotés.
- Palette neutre : elle ne rappelle ni l'État ni un parti, sans dégradé ni violet ; accents thématiques sourds. Les couleurs des partis n'apparaissent qu'en anneau autour des portraits et en en-tête de fiche, même règle pour tous.
- À ne jamais ressembler à : un site gouvernemental, une appli gadget ou gamifiée, les applis à cartes à swiper (dégradé violet).

## Evidence on Hand

- Données éditoriales : data/candidats/\*.csv (325 propositions sourcées, 8 par candidat pour 37 d'entre eux, 49 candidats, chacun avec la source datée de sa candidature et le statut de son programme 2027 ; chaque proposition dit son type de source), data/enjeux.json (21 questions communes qui réunissent 55 propositions), data/lois.json (53 scrutins parlementaires réels vérifiés, de 2017 à 2026 : Assemblée, Sénat, Parlement européen), data/sujets.json (83 sujets, l'onglet « Contexte » de chaque question : faits datés, options en débat, sources), data/mots.json (85 mots techniques expliqués).
- Qualité des sources : chaque proposition renvoie à un document précis qui la contient (vérifié contre sa source ; date et détail dans la note de validation de chaque élément, `npm run a-verifier`). Plusieurs mesures viennent de programmes 2022, faute de programme 2027 publié.
- Charte graphique : src/constants/theme.ts, logo vectoriel assets/brand/mark.svg, contrat de direction .impeccable/surfaces/src-app-tabs-index-tsx.md.

## Product Principles

1. Neutralité et équité absolue entre tous les candidats.
2. Confidentialité totale : tout le calcul et les votes restent sur l'appareil.
3. Rigueur des faits : distinction stricte entre promesse de campagne et vote parlementaire effectif, et entre vote individuel et vote de groupe.
4. Entrée d'un candidat : candidature annoncée ou investie par son parti, avec une source datée ; même nombre de propositions pour tous.
5. Clarté et calme : l'utilisateur doit repartir avec le sentiment de s'être fait son avis, sans pression.
6. Clarté cognitive des questions : questions formulées de façon directe et affirmative. Interdiction absolue des doubles négations et des tournures de rejet procédural (ex: « Rejet de... » où voter « Contre » reviendrait à être pour la mesure). Répondre « Pour » doit toujours signifier sans ambiguïté le soutien au fond de la mesure.

## Accessibility & Inclusion

- Thème clair contrasté avec ratios conformes WCAG AA.
- Support du responsive web et mobile avec cibles tactiles adaptées (min 44px).
- Labels et rôles d'accessibilité sur les éléments interactifs ; animations coupées si « Réduire les animations » est actif.
