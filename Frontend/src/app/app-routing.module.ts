import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FEATURE_ROUTES } from './features/features.routes';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'autores' },
  ...FEATURE_ROUTES,
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}