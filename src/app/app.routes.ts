import { Routes } from '@angular/router';
import { PcComponentsComponent } from './pc-components/pc-components.component';
import { AddPcComponentComponent } from './add-pc-component/add-pc-component.component';
import { UpdatePcComponentComponent } from './update-pc-component/update-pc-component.component';
import { SearchByNameComponent } from './search-by-name/search-by-name.component';
import { SearchByCategoryComponent } from './search-by-category/search-by-category.component';

export const routes: Routes = [
  { path: 'components', component: PcComponentsComponent },
  { path: 'add', component: AddPcComponentComponent },
  { path: 'edit/:id', component: UpdatePcComponentComponent },
  { path: 'search/name', component: SearchByNameComponent },
  { path: 'search/category', component: SearchByCategoryComponent },
  { path: '', redirectTo: 'components', pathMatch: 'full' },
  { path: '**', redirectTo: 'components' }
];
