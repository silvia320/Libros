import { Component } from '@angular/core';
import { MENU } from './menu';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false
})
export class AppComponent {
  readonly title = 'Libros';
  readonly menu = MENU;
}