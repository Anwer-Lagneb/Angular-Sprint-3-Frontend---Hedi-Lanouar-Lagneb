import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Categorie } from '../model/categorie.model';
import { PcComponent } from '../model/pc-component.model';
import { PcComponentService } from '../services/pc-component.service';

@Component({ selector: 'app-search-by-category', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './search-by-category.component.html' })
export class SearchByCategoryComponent implements OnInit {
  categories: Categorie[] = [];
  components: PcComponent[] = [];
  selectedCategory?: number;
  constructor(private readonly service: PcComponentService) {}
  ngOnInit(): void { this.service.listeCategories().subscribe((categories) => this.categories = categories); }
  rechercher(): void {
    if (this.selectedCategory !== undefined) this.service.rechercherParCategorie(Number(this.selectedCategory)).subscribe((components) => this.components = components);
  }
}
