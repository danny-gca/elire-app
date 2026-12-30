import { DEMARCHES } from '@/constants/scrutin';
import { joursAvant, prochainTour } from '@/lib/scrutin';

describe('joursAvant', () => {
  it('compte en jours de calendrier, quelle que soit l’heure', () => {
    expect(joursAvant('2027-04-11', new Date(2026, 11, 30, 0, 5))).toBe(102);
    expect(joursAvant('2027-04-11', new Date(2026, 11, 30, 23, 55))).toBe(102);
  });

  it('ne perd pas de jour au passage à l’heure d’été', () => {
    expect(joursAvant('2027-03-29', new Date(2027, 2, 27, 23, 30))).toBe(2);
  });
});

describe('prochainTour', () => {
  it('annonce le premier tour, jusqu’au jour même', () => {
    expect(prochainTour(new Date(2026, 11, 30))?.titre).toBe('Premier tour dans 102 jours');
    expect(prochainTour(new Date(2027, 3, 10))?.titre).toBe('Premier tour demain');
    expect(prochainTour(new Date(2027, 3, 11, 22))?.titre).toBe('Premier tour aujourd’hui');
  });

  it('passe au second tour le lendemain, puis se tait', () => {
    expect(prochainTour(new Date(2027, 3, 12))).toEqual({ titre: 'Second tour dans 13 jours', date: '2027-04-25' });
    expect(prochainTour(new Date(2027, 3, 25))?.titre).toBe('Second tour aujourd’hui');
    expect(prochainTour(new Date(2027, 3, 26))).toBeNull();
  });
});

describe('DEMARCHES', () => {
  it('ne renvoie que vers des sites de l’État', () => {
    for (const { url } of DEMARCHES.flatMap((d) => d.liens)) {
      expect(new URL(url).hostname).toMatch(/\.gouv\.fr$/);
    }
  });
});
