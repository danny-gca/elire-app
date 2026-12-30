import { PREMIER_TOUR, SECOND_TOUR } from '@/constants/scrutin';

const JOUR_MS = 24 * 60 * 60 * 1000;

/** Jours de calendrier jusqu'à la date : l'heure et le changement d'heure ne comptent pas. */
export function joursAvant(isoDate: string, now: Date): number {
  const [year, month, day] = isoDate.split('-').map(Number);
  return Math.round(
    (Date.UTC(year, month - 1, day) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / JOUR_MS,
  );
}

function dansJours(tour: string, jours: number): string {
  if (jours === 0) {
    return `${tour} aujourd’hui`;
  }
  return jours === 1 ? `${tour} demain` : `${tour} dans ${jours} jours`;
}

export interface Echeance {
  titre: string;
  date: string;
}

/** Prochain tour à annoncer ; rien une fois le second passé. */
export function prochainTour(now: Date): Echeance | null {
  const premier = joursAvant(PREMIER_TOUR, now);
  if (premier >= 0) {
    return { titre: dansJours('Premier tour', premier), date: PREMIER_TOUR };
  }
  const second = joursAvant(SECOND_TOUR, now);
  return second >= 0 ? { titre: dansJours('Second tour', second), date: SECOND_TOUR } : null;
}
