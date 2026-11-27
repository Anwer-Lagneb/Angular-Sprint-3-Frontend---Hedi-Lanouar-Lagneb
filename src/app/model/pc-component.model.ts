import { Categorie } from './categorie.model';

export interface PcComponent {
  idComponent?: number;
  nomComponent: string;
  prixComponent: number;
  dateCreation?: string | Date;
  categorie?: Categorie;
}
