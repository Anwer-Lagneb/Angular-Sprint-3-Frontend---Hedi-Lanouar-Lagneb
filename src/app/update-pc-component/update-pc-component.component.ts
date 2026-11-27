import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Categorie } from '../model/categorie.model';
import { PcComponent } from '../model/pc-component.model';
import { PcComponentService } from '../services/pc-component.service';

@Component({ selector: 'app-update-pc-component', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './update-pc-component.component.html' })
export class UpdatePcComponentComponent implements OnInit {
  component?: PcComponent;
  categories: Categorie[] = [];
  updatedCatId?: number;
  constructor(private readonly service: PcComponentService, private readonly route: ActivatedRoute, private readonly router: Router) {}

  ngOnInit(): void {
    this.service.listeCategories().subscribe((categories) => this.categories = categories);
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.consulterComponent(id).subscribe((component) => {
      this.component = component;
      this.updatedCatId = component.categorie?.idCat;
    });
  }

  updateComponent(): void {
    if (!this.component) return;
    if (this.updatedCatId !== undefined) this.component.categorie = this.categories.find((category) => category.idCat === Number(this.updatedCatId));
    this.service.updateComponent(this.component).subscribe(() => this.router.navigate(['/components']));
  }
}
