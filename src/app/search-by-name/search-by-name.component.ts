import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PcComponent } from '../model/pc-component.model';
import { PcComponentService } from '../services/pc-component.service';

@Component({ selector: 'app-search-by-name', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './search-by-name.component.html' })
export class SearchByNameComponent {
  nom = '';
  components: PcComponent[] = [];
  constructor(private readonly service: PcComponentService) {}
  rechercher(): void { this.service.rechercherParNom(this.nom).subscribe((components) => this.components = components); }
}
