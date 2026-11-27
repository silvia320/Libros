import { Routes } from '@angular/router';
import { AutorListComponent } from './autores/autores-list.component';
import { CategoriaListComponent } from './categorias/categorias-list.component';
import { LibroListComponent } from './libros/libros-list.component';

export const FEATURE_ROUTES: Routes = [
  { path: 'autores', component: AutorListComponent },
  { path: 'categorias', component: CategoriaListComponent },
  { path: 'libros', component: LibroListComponent },
];