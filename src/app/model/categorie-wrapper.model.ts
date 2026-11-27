import { Categorie } from './categorie.model';

export interface CategorieWrapper {
  _embedded: { categories: Categorie[] };
}
