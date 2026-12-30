import { candidatureText, programmeText, retraitText, TYPE_SOURCE_LABELS } from '@/lib/format';

describe('retraitText', () => {
  it('date le retrait', () => {
    expect(retraitText('2026-11-21')).toBe('Candidature retirée le 21\u00a0nov.\u00a02026');
  });
});

describe('candidatureText', () => {
  it('dit le statut et la date', () => {
    expect(candidatureText({ statut: 'annoncee', date: '2026-05-22', sourceUrl: 'https://a.fr' })).toBe(
      'Candidature annoncée le 22 mai 2026',
    );
    expect(candidatureText({ statut: 'investie', date: '2026-05-22', sourceUrl: 'https://a.fr' })).toBe(
      'Investiture de son parti le 22\u00a0mai\u00a02026',
    );
    expect(candidatureText({ statut: 'pressentie', date: '2026-07-10', sourceUrl: 'https://a.fr' })).toContain(
      'pas encore annoncée',
    );
    expect(candidatureText({ statut: 'officielle', date: '2027-03-15', sourceUrl: 'https://a.fr' })).toBe(
      'Candidature officielle, liste du Conseil constitutionnel du 15\u00a0mars\u00a02027',
    );
  });
});

describe('TYPE_SOURCE_LABELS', () => {
  it('nomme chaque type de source', () => {
    expect(TYPE_SOURCE_LABELS).toEqual({
      programme_2027: 'Programme 2027',
      programme_anterieur: 'Programme précédent',
      prise_de_position: 'Prise de position',
    });
  });
});

describe('programmeText', () => {
  it('dit le statut du programme 2027 et sa date', () => {
    expect(programmeText({ statut: 'complet', url: 'https://a.fr', date: '2026-09-12' })).toBe(
      'Programme 2027 complet, publié le 12\u00a0sept.\u00a02026',
    );
    expect(programmeText({ statut: 'partiel', url: 'https://a.fr', date: '2026-09-12' })).toBe(
      'Programme 2027 partiel (premières mesures), publié le 12\u00a0sept.\u00a02026',
    );
    expect(programmeText({ statut: 'partiel', url: 'https://a.fr' })).toBe(
      'Programme 2027 partiel (premières mesures)',
    );
    expect(programmeText({ statut: 'aucun' })).toBe(
      'Pas de programme 2027 publié : mesures tirées d’un programme précédent ou de prises de position.',
    );
  });
});
