import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Categoria } from '../../models/categorias';
import { Lookup } from '../../models/lookup';
import { CategoriaService } from '../../services/categorias.service';
import { errorText, fromIsoDate, showServerErrors, toIsoDate, withSeconds } from '../../shared/form-utils';

@Component({
  selector: 'app-categorias-form',
  templateUrl: './categorias-form.component.html',
  standalone: false
})
export class CategoriaFormComponent implements OnInit {
  private readonly service = inject(CategoriaService);
  private readonly dialogRef = inject<MatDialogRef<CategoriaFormComponent, boolean>>(MatDialogRef);
  private readonly data = inject<{ item: Categoria | null; fixed: Record<string, unknown> }>(MAT_DIALOG_DATA);

  readonly isEdit = !!this.data.item;
  readonly errorText = errorText;
  saving = false;
  serverMessage: string | null = null;


  form = new FormGroup({
    Nombre: new FormControl<string | null>('', [Validators.required, Validators.maxLength(60)]),
  });

  ngOnInit(): void {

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
    const body: Categoria = {
      Nombre: v.Nombre ?? '',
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