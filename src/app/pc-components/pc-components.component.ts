import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PcComponent } from '../model/pc-component.model';
import { PcComponentService } from '../services/pc-component.service';

@Component({
  selector: 'app-pc-components', standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './pc-components.component.html'
})
export class PcComponentsComponent implements OnInit {
  components: PcComponent[] = [];
  constructor(private readonly service: PcComponentService) {}

  ngOnInit(): void { this.chargerComponents(); }

  chargerComponents(): void {
    this.service.listeComponents().subscribe((components) => this.components = components);
  }

  supprimerComponent(component: PcComponent): void {
    if (component.idComponent === undefined || !confirm('Voulez-vous supprimer ce composant ?')) return;
    this.service.supprimerComponent(component.idComponent).subscribe(() => this.chargerComponents());
  }
}
