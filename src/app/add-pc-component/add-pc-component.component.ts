import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Categorie } from '../model/categorie.model';
import { PcComponent } from '../model/pc-component.model';
import { PcComponentService } from '../services/pc-component.service';

@Component({ selector: 'app-add-pc-component', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './add-pc-component.component.html' })
export class AddPcComponentComponent implements OnInit {
  component: PcComponent = { nomComponent: '', prixComponent: 0 };
  categories: Categorie[] = [];
  newIdCat?: number;
  constructor(private readonly service: PcComponentService, private readonly router: Router) {}

  ngOnInit(): void { this.service.listeCategories().subscribe((categories) => this.categories = categories); }

  ajouterComponent(): void {
    if (this.newIdCat !== undefined) this.component.categorie = this.categories.find((category) => category.idCat === Number(this.newIdCat));
    this.component.dateCreation = new Date().toISOString();
    this.service.ajouterComponent(this.component).subscribe(() => this.router.navigate(['/components']));
  }
}
