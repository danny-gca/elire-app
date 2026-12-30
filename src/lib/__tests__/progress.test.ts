import type { Proposition } from '@/schemas/dataset';

import { allVoted, isPause, nextMilestone, notesPerCandidat, opinionCount, rankedCount } from '../progress';

const prop = (id: string, candidatId: string) => ({ id, candidatId }) as Proposition;
const props = [prop('a1', 'a'), prop('a2', 'a'), prop('b1', 'b'), prop('b2', 'b')];

describe('progress', () => {
  it('ne compte pas « Je ne sais pas » comme un avis', () => {
    expect(opinionCount({ a1: 2, a2: 0 }, { l1: 'pour' })).toBe(2);
  });

  it('tout voté : chaque proposition et chaque scrutin a une réponse, « Je ne sais pas » compris', () => {
    const lois = [{ id: 'l1' }];
    expect(allVoted({ a1: 0, a2: 1, b1: 2, b2: -1 }, { l1: 'pour' }, props, lois)).toBe(true);
    expect(allVoted({ a1: 0, a2: 1, b1: 2 }, { l1: 'pour' }, props, lois)).toBe(false);
    expect(allVoted({ a1: 0, a2: 1, b1: 2, b2: -1 }, {}, props, lois)).toBe(false);
  });

  it('classe un candidat dès 2 propositions notées, hors « Je ne sais pas »', () => {
    expect(rankedCount(props, { a1: 1, a2: -1, b1: 2, b2: 0 })).toBe(1);
  });

  it('compte les propositions notées de chaque candidat, même sans note', () => {
    expect(notesPerCandidat(props, { a1: 1, b1: 2, b2: -1 }, ['a', 'b', 'c'])).toEqual([2, 1, 0]);
  });

  it('annonce le Classement, puis le bilan de dix votes', () => {
    expect(nextMilestone(6, 0, 17)).toEqual({
      lead: 'Classement dans',
      value: 4,
      text: 'votes',
      ranked: 0,
      candidats: 17,
      sideLabel: '0 candidat classé sur 17',
      ratio: 0.6,
    });
    expect(nextMilestone(9, 0, 17).text).toBe('vote');
    expect(nextMilestone(13, 9, 17)).toEqual({
      lead: 'Bilan dans',
      value: 7,
      text: 'votes',
      ranked: 9,
      candidats: 17,
      sideLabel: '9 candidats classés sur 17',
      ratio: 0.3,
    });
    expect(nextMilestone(20, 1, 17)).toMatchObject({
      lead: 'Bilan dans',
      value: 10,
      text: 'votes',
      sideLabel: '1 candidat classé sur 17',
      ratio: 0,
    });
  });

  it('marque une pause à chaque dizaine dès 10 avis', () => {
    expect([9, 10, 15, 20].map(isPause)).toEqual([false, true, false, true]);
  });
});
