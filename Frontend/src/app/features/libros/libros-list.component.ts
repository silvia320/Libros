import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { Libro } from '../../models/libros';
import { LibroService } from '../../services/libros.service';
import { AutorService } from '../../services/autores.service';
import { CategoriaService } from '../../services/categorias.service';
import { LibroFormComponent } from './libros-form.component';

@Component({
  selector: 'app-libros-list',
  templateUrl: './libros-list.component.html',
  standalone: false
})
export class LibroListComponent implements OnInit {
  private readonly service = inject(LibroService);
  private readonly dialog = inject(MatDialog);
  private readonly snack = inject(MatSnackBar);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly autorService = inject(AutorService);
  private readonly categoriaService = inject(CategoriaService);

  titulo = 'Libros';
  displayedColumns = ['Id', 'Titulo', 'Isbn', 'Anio', 'Disponible', 'AutorId', 'CategoriaId', 'actions'];
  dataSource = new MatTableDataSource<Libro>([]);
  loading = false;

  fks: Record<string, { label: string; route: string }> = { AutorId: { label: 'Autor', route: 'autores' }, CategoriaId: { label: 'Categoria', route: 'categorias' } };
  private readonly numericFks: string[] = ['AutorId', 'CategoriaId'];
  names: Record<string, Map<string, string>> = {};
  filter: { prop: string; value: string } | null = null;

  @ViewChild(MatPaginator) set paginator(p: MatPaginator | undefined) {
    if (p) { this.dataSource.paginator = p; }
  }

  ngOnInit(): void {
    this.loadNames();
    this.route.queryParamMap.subscribe(q => {
      const prop = Object.keys(this.fks).find(k => q.has(k));
      this.filter = prop ? { prop, value: q.get(prop)! } : null;
      this.load();
    });
  }

  load(): void {
    this.loading = true;
    const params = this.filter ? { [this.filter.prop]: this.filter.value } : undefined;
    this.service.list(params).subscribe({
      next: rows => { this.dataSource.data = rows; this.loading = false; },
      error: e => { this.loading = false; this.snack.open(e.error?.message ?? 'No se pudo cargar la lista', 'Cerrar', { duration: 5000 }); }
    });
  }

  applyFilter(ev: Event): void {
    this.dataSource.filter = (ev.target as HTMLInputElement).value.trim().toLowerCase();
  }

  nameOf(route: string, id: unknown): string {
    return this.names[route]?.get(String(id)) ?? String(id);
  }

  openForm(item?: Libro): void {
    const fixed: Record<string, unknown> = {};
    if (this.filter) {
      fixed[this.filter.prop] = this.numericFks.includes(this.filter.prop) ? Number(this.filter.value) : this.filter.value;
    }
    const ref = this.dialog.open(LibroFormComponent, {
      width: '620px', maxWidth: '95vw', disableClose: true, data: { item: item ?? null, fixed }
    });
    ref.afterClosed().subscribe(saved => {
      if (saved) { this.snack.open('Guardado', undefined, { duration: 2500 }); this.loadNames(); this.load(); }
    });
  }

  remove(item: Libro): void {
    if (!confirm('¿Eliminar este registro?')) { return; }
    this.service.delete(item.Id!).subscribe({
      next: () => { this.snack.open('Eliminado', undefined, { duration: 2500 }); this.loadNames(); this.load(); },
      error: e => this.snack.open(e.error?.message ?? 'No se pudo eliminar', 'Cerrar', { duration: 6000 })
    });
  }

  goTo(route: string, fkProp: string, id: unknown): void {
    this.router.navigate(['/', route], { queryParams: { [fkProp]: id } });
  }

  clearFilter(): void {
    this.router.navigate([], { queryParams: {} });
  }

  private loadNames(): void {
    this.autorService.lookup().subscribe(items => (this.names['autores'] = new Map(items.map(i => [String(i.Id), i.Label]))));
    this.categoriaService.lookup().subscribe(items => (this.names['categorias'] = new Map(items.map(i => [String(i.Id), i.Label]))));
  }
}