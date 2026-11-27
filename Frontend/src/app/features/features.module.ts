import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { AutorFormComponent } from './autores/autores-form.component';
import { AutorListComponent } from './autores/autores-list.component';
import { CategoriaFormComponent } from './categorias/categorias-form.component';
import { CategoriaListComponent } from './categorias/categorias-list.component';
import { LibroFormComponent } from './libros/libros-form.component';
import { LibroListComponent } from './libros/libros-list.component';

@NgModule({
  declarations: [
    AutorListComponent, AutorFormComponent,
    CategoriaListComponent, CategoriaFormComponent,
    LibroListComponent, LibroFormComponent,
  ],
  imports: [SharedModule]
})
export class FeaturesModule {}