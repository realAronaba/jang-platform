export type AxeThematique = 'data' | 'digital' | 'tech';

export type Status = 'disponible' | 'bientot' | 'occupe';

export interface Session {
  id: string;
  date: number;
  mois: string;
  axe: AxeThematique;
  titre: string;
  duree: string;
  format: 'Présentiel' | 'Distanciel' | 'Hybride';
  lieu: string;
  places: number;
  placesMax: number;
  formateur: string;
}

export interface Trainer {
  id: string;
  initiales: string;
  nom: string;
  specialite: string;
  statut: Status;
  prochaineDispo?: string;
}
