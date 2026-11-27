import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { Categoria } from '../../models/categorias';
import { CategoriaService } from '../../services/categorias.service';
import { CategoriaFormComponent } from './categorias-form.component';

@Component({
  selector: 'app-categorias-list',
  templateUrl: './categorias-list.component.html',
  standalone: false
})
export class CategoriaListComponent implements OnInit {
  private readonly service = inject(CategoriaService);
  private readonly dialog = inject(MatDialog);
  private readonly snack = inject(MatSnackBar);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  titulo = 'Categorias';
  displayedColumns = ['Id', 'Nombre', 'actions'];
  dataSource = new MatTableDataSource<Categoria>([]);
  loading = false;
  fks: Record<string, { label: string; route: string }> = {};
  private readonly numericFks: string[] = [];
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

  openForm(item?: Categoria): void {
    const fixed: Record<string, unknown> = {};
    if (this.filter) {
      fixed[this.filter.prop] = this.numericFks.includes(this.filter.prop) ? Number(this.filter.value) : this.filter.value;
    }
    const ref = this.dialog.open(CategoriaFormComponent, {
      width: '620px', maxWidth: '95vw', disableClose: true, data: { item: item ?? null, fixed }
    });
    ref.afterClosed().subscribe(saved => {
      if (saved) { this.snack.open('Guardado', undefined, { duration: 2500 }); this.loadNames(); this.load(); }
    });
  }

  remove(item: Categoria): void {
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
  }
}