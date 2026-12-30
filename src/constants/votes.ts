import { VoteColors, VoteTints } from '@/constants/theme';
import { UNSURE, type LoiVoteValue, type VoteValue } from '@/lib/scoring';

export interface VoteChoice {
  value: VoteValue;
  label: string;
  /** Points du vote, montrés seulement dans le calcul du score (typographie : vrai signe moins). */
  sign: string;
  color: string;
  tint: string;
}

// Les quatre niveaux d'avis, de « Pas du tout d'accord » à « Tout à fait d'accord ».
export const VOTE_CHOICES: VoteChoice[] = [
  {
    value: -2,
    label: 'Pas du tout d’accord',
    sign: '−2',
    color: VoteColors['-2'],
    tint: VoteTints['-2'],
  },
  {
    value: -1,
    label: 'Plutôt pas d’accord',
    sign: '−1',
    color: VoteColors['-1'],
    tint: VoteTints['-1'],
  },
  { value: 1, label: 'Plutôt d’accord', sign: '+1', color: VoteColors['1'], tint: VoteTints['1'] },
  {
    value: 2,
    label: 'Tout à fait d’accord',
    sign: '+2',
    color: VoteColors['2'],
    tint: VoteTints['2'],
  },
];

/** Pas un niveau : la question est passée sans compter dans le score. */
export const UNSURE_CHOICE: VoteChoice = {
  value: UNSURE,
  label: 'Je ne sais pas',
  sign: '',
  color: VoteColors['0'],
  tint: VoteTints['0'],
};

/** Libellé sur deux lignes, pour les boutons et les étiquettes étroites. */
export function stackedLabel(choice: VoteChoice): string {
  return choice.label.replace(' d’accord', '\nd’accord');
}

export function voteChoice(value: VoteValue | undefined): VoteChoice | undefined {
  return value === UNSURE ? UNSURE_CHOICE : VOTE_CHOICES.find((c) => c.value === value);
}

export interface LoiChoice {
  value: LoiVoteValue;
  label: string;
  color: string;
  tint: string;
}

// Les trois choix de l'hémicycle, dans l'ordre de la rangée.
export const LOI_CHOICES: LoiChoice[] = [
  { value: 'contre', label: 'Contre', color: VoteColors['-1'], tint: VoteTints['-1'] },
  { value: 'abstention', label: 'Abstention', color: VoteColors['0'], tint: VoteTints['0'] },
  { value: 'pour', label: 'Pour', color: VoteColors['1'], tint: VoteTints['1'] },
];

export function loiChoice(value: LoiVoteValue | undefined): LoiChoice | undefined {
  return LOI_CHOICES.find((c) => c.value === value);
}
