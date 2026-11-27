import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Libro } from '../../models/libros';
import { Lookup } from '../../models/lookup';
import { LibroService } from '../../services/libros.service';
import { errorText, fromIsoDate, showServerErrors, toIsoDate, withSeconds } from '../../shared/form-utils';
import { AutorService } from '../../services/autores.service';
import { CategoriaService } from '../../services/categorias.service';

@Component({
  selector: 'app-libros-form',
  templateUrl: './libros-form.component.html',
  standalone: false
})
export class LibroFormComponent implements OnInit {
  private readonly service = inject(LibroService);
  private readonly dialogRef = inject<MatDialogRef<LibroFormComponent, boolean>>(MatDialogRef);
  private readonly data = inject<{ item: Libro | null; fixed: Record<string, unknown> }>(MAT_DIALOG_DATA);
  private readonly autorService = inject(AutorService);
  private readonly categoriaService = inject(CategoriaService);

  readonly isEdit = !!this.data.item;
  readonly errorText = errorText;
  saving = false;
  serverMessage: string | null = null;

  optAutores: Lookup[] = [];
  optCategorias: Lookup[] = [];

  form = new FormGroup({
    Titulo: new FormControl<string | null>('', [Validators.required, Validators.maxLength(150)]),
    Isbn: new FormControl<string | null>('', [Validators.maxLength(20)]),
    Anio: new FormControl<number | null>(null),
    Disponible: new FormControl<boolean>(true, { nonNullable: true }),
    AutorId: new FormControl<number | null>(null, [Validators.required]),
    CategoriaId: new FormControl<number | null>(null, [Validators.required]),
  });

  ngOnInit(): void {
    this.autorService.lookup().subscribe(items => (this.optAutores = items));
    this.categoriaService.lookup().subscribe(items => (this.optCategorias = items));

    const item = this.data.item;
    if (item) {
      this.form.patchValue({
        ...item,

      });
    }
    for (const [prop, value] of Object.entries(this.data.fixed)) {
      this.form.get(prop)?.setValue(value);
      this.form.get(prop)?.disable();
    }
  }

  save(): void {
    this.serverMessage = null;
    this.form.markAllAsTouched();
    if (this.form.invalid) { return; }

    const v = this.form.getRawValue();
    const body: Libro = {
      Titulo: v.Titulo ?? '',
      Isbn: v.Isbn || null,
      Anio: v.Anio ?? null,
      Disponible: v.Disponible,
      AutorId: v.AutorId!,
      CategoriaId: v.CategoriaId!,
    };
    if (this.data.item) { body.Id = this.data.item.Id; }

    this.saving = true;
    const request = this.data.item ? this.service.update(this.data.item.Id!, body) : this.service.create(body);
    request.subscribe({
      next: () => { this.saving = false; this.dialogRef.close(true); },
      error: (e: HttpErrorResponse) => { this.saving = false; this.serverMessage = showServerErrors(this.form, e); }
    });
  }

  cancel(): void { this.dialogRef.close(false); }
}