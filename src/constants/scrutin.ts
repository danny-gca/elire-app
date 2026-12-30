// Dates et règles du scrutin, lues sur info.gouv.fr, service-public.gouv.fr et maprocuration.gouv.fr le 2026-12-30.
export const PREMIER_TOUR = '2027-04-11';
export const SECOND_TOUR = '2027-04-25';

export interface Demarche {
  titre: string;
  paragraphes: string[];
  liens: { label: string; url: string }[];
}

export const DEMARCHES: Demarche[] = [
  {
    titre: 'Être inscrit sur les listes électorales',
    paragraphes: [
      'Inscription au plus tard le 5 mars 2027. Le délai va jusqu’au 1er avril si vous avez 18 ans, venez de déménager, d’acquérir la nationalité française ou de retrouver votre droit de vote.',
      'En Nouvelle-Calédonie, les règles sont différentes.',
    ],
    liens: [
      {
        label: 'Vérifier mon inscription et mon bureau de vote',
        url: 'https://situation.elections.interieur.gouv.fr/',
      },
      { label: 'M’inscrire en ligne', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/R16396' },
      { label: 'Voir les délais', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F34240' },
    ],
  },
  {
    titre: 'Donner procuration si vous êtes absent',
    paragraphes: [
      'Vous choisissez librement l’électeur qui votera à votre place, dans votre bureau de vote.',
      'La demande se fait en ligne, puis vous faites vérifier votre identité au commissariat, à la gendarmerie ou au consulat. Avec une identité numérique certifiée, pas de déplacement.',
      'Dernier délai : le vendredi avant chaque tour, à minuit. Mieux vaut s’y prendre plus tôt.',
    ],
    liens: [
      { label: 'Faire ma procuration', url: 'https://www.maprocuration.gouv.fr/' },
      { label: 'Voir les règles', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1604' },
    ],
  },
  {
    titre: 'Le jour du vote',
    paragraphes: [
      'Apportez l’original d’une pièce d’identité : carte d’identité, passeport ou permis de conduire, par exemple. Elle n’est pas obligatoire dans les communes de moins de 1 000 habitants.',
      'La carte électorale n’est pas obligatoire, et ne remplace pas la pièce d’identité.',
    ],
    liens: [
      { label: 'Voir les pièces acceptées', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1361' },
    ],
  },
];

export const DATES_NOTE =
  'Vote le samedi, la veille, en Guadeloupe, Martinique, Guyane, Polynésie française, à Saint-Pierre-et-Miquelon, Saint-Barthélemy et Saint-Martin.';
export const DATES_URL = 'https://www.info.gouv.fr/actualite/presidentielle-2027-les-dates-officielles';
