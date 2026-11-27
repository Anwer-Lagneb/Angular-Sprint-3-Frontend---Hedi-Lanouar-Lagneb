import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { PcComponent } from '../model/pc-component.model';
import { Categorie } from '../model/categorie.model';
import { CategorieWrapper } from '../model/categorie-wrapper.model';
import { PcComponentsWrapper } from '../model/pc-components-wrapper.model';

const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };

@Injectable({ providedIn: 'root' })
export class PcComponentService {
  private readonly apiURL = environment.apiURL;
  private readonly categoryURL = environment.categoryURL;
  private readonly componentRestURL = environment.componentRestURL;

  constructor(private readonly http: HttpClient) {}

  listeComponents(): Observable<PcComponent[]> {
    return this.http.get<PcComponent[]>(this.apiURL);
  }

  consulterComponent(id: number): Observable<PcComponent> {
    return this.http.get<PcComponent>(`${this.apiURL}/${id}`);
  }

  ajouterComponent(component: PcComponent): Observable<PcComponent> {
    return this.http.post<PcComponent>(this.apiURL, component, httpOptions);
  }

  updateComponent(component: PcComponent): Observable<PcComponent> {
    return this.http.put<PcComponent>(this.apiURL, component, httpOptions);
  }

  supprimerComponent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/${id}`, httpOptions);
  }

  rechercherParCategorie(idCat: number): Observable<PcComponent[]> {
    return this.http.get<PcComponent[]>(`${this.apiURL}/prodscat/${idCat}`);
  }

  rechercherParNom(nom: string): Observable<PcComponent[]> {
    const params = new HttpParams().set('nom', nom);
    return this.http.get<PcComponentsWrapper>(`${this.componentRestURL}/search/findByNomComponentContains`, { params })
      .pipe(map((result) => result._embedded?.pcComponents ?? []));
  }

  listeCategories(): Observable<Categorie[]> {
    return this.http.get<CategorieWrapper>(this.categoryURL)
      .pipe(map((result) => result._embedded?.categories ?? []));
  }
}
