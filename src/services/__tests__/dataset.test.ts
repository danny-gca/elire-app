import {
  candidats,
  candidatsRetires,
  getCandidat,
  getLoisByCandidat,
  getPropositionsByCandidat,
  lois,
  propositions,
  questions,
} from '@/services/dataset';

// Candidature retirée : archive sur la fiche, absente de Voter, du Classement et des scrutins.
describe('candidats retirés', () => {
  const retire = candidatsRetires[0];

  it('existent dans les données, hors de la liste en lice', () => {
    expect(retire).toBeDefined();
    expect(candidats.some((c) => c.id === retire.id)).toBe(false);
    expect(getCandidat(retire.id)?.retrait).toBeDefined();
  });

  it('ne sont plus posés ni comptés', () => {
    const ids = new Set(candidatsRetires.map((c) => c.id));
    expect(propositions.some((p) => ids.has(p.candidatId))).toBe(false);
    expect(lois.some((l) => Object.keys(l.votes).some((id) => ids.has(id)))).toBe(false);
    const posees = new Set(questions.map((q) => q.id));
    expect(getPropositionsByCandidat(retire.id).some((p) => posees.has(p.id))).toBe(false);
  });

  it('gardent leurs propositions et leurs votes sur la fiche', () => {
    expect(getPropositionsByCandidat(retire.id).length).toBeGreaterThan(0);
    const avecVotes = candidatsRetires.find((c) => getLoisByCandidat(c.id).length > 0);
    expect(avecVotes).toBeDefined();
  });
});
