import raw from '@/data/dataset.json';
import type { Dataset, Enjeu, Loi, Sujet, VoteCandidatLoi } from '@/schemas/dataset';

// Données publiques embarquées dans le bundle : accès synchrone, déjà validées par build:data.
const dataset = raw as unknown as Dataset;

export const { metadata, partis, thematiques, enjeux, glossaire, mots, sujets } = dataset;

// Candidature retirée : fiche et propositions gardées en archive, hors Voter, Classement et scrutins (CONTRIBUTING, Entrée d'un candidat).
export const candidats = dataset.candidats.filter((c) => !c.retrait);
export const candidatsRetires = dataset.candidats.filter((c) => c.retrait);
const enLice = new Set(candidats.map((c) => c.id));
export const propositions = dataset.propositions.filter((p) => enLice.has(p.candidatId));
export const lois: Loi[] = dataset.lois.map((l) => ({
  ...l,
  votes: Object.fromEntries(Object.entries(l.votes).filter(([id]) => enLice.has(id))),
}));
/** Propositions posées seules dans Voter ; les autres passent par leur enjeu. */
export const soloPropositions = propositions.filter((p) => !p.enjeuId);
/** Ce qu'on vote dans Voter, hors scrutins : une proposition seule ou un enjeu. */
export const questions: { id: string; thematiqueId: string }[] = [...soloPropositions, ...enjeux];
const enjeuxById = new Map(enjeux.map((e) => [e.id, e]));

export function getEnjeu(id: string): Enjeu | undefined {
  return enjeuxById.get(id);
}

// Chaque proposition, scrutin ou question commune pointe vers son sujet (sujetId, contrôlé au build).
const sujetsById = new Map(sujets.map((s) => [s.id, s]));
// Une proposition d'une question commune prend le sujet de la question.
const sujetIdByItem = new Map<string, string | undefined>([
  ...lois.map((l) => [l.id, l.sujetId] as const),
  ...enjeux.map((e) => [e.id, e.sujetId] as const),
  ...dataset.propositions.map(
    (p) => [p.id, p.sujetId ?? (p.enjeuId ? enjeuxById.get(p.enjeuId)?.sujetId : undefined)] as const,
  ),
]);

/** Sujet de l'onglet « Contexte » d'une proposition, d'un scrutin ou d'une question commune. */
export function getSujet(itemId: string): Sujet | undefined {
  const sujetId = sujetIdByItem.get(itemId);
  return sujetId ? sujetsById.get(sujetId) : undefined;
}

// Les fiches, retirés compris.
const candidatsById = new Map(dataset.candidats.map((c) => [c.id, c]));
const thematiquesById = new Map(thematiques.map((t) => [t.id, t]));

export function getCandidat(id: string) {
  return candidatsById.get(id);
}

export function getThematique(id: string) {
  return thematiquesById.get(id);
}

/** Propositions de la fiche, archive d'un candidat retiré comprise. */
export function getPropositionsByCandidat(candidatId: string) {
  return dataset.propositions.filter((p) => p.candidatId === candidatId);
}

/** Votes de la fiche, archive d'un candidat retiré comprise. */
export function getLoisByCandidat(candidatId: string): { loi: Loi; vote: VoteCandidatLoi }[] {
  return dataset.lois.filter((l) => l.votes[candidatId]).map((l) => ({ loi: l, vote: l.votes[candidatId] }));
}
