import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Autor } from '../../models/autores';
import { Lookup } from '../../models/lookup';
import { AutorService } from '../../services/autores.service';
import { errorText, fromIsoDate, showServerErrors, toIsoDate, withSeconds } from '../../shared/form-utils';


@Component({
  selector: 'app-autores-form',
  templateUrl: './autores-form.component.html',
  standalone: false
})
export class AutorFormComponent implements OnInit {
  private readonly service = inject(AutorService);
  private readonly dialogRef = inject<MatDialogRef<AutorFormComponent, boolean>>(MatDialogRef);
  private readonly data = inject<{ item: Autor | null; fixed: Record<string, unknown> }>(MAT_DIALOG_DATA);

  readonly isEdit = !!this.data.item;
  readonly errorText = errorText;
  saving = false;
  serverMessage: string | null = null;

  form = new FormGroup({
    Nombre: new FormControl<string | null>('', [Validators.required, Validators.maxLength(100)]),
    Pais: new FormControl<string | null>('', [Validators.maxLength(60)]),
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
    const body: Autor = {
      Nombre: v.Nombre ?? '',
      Pais: v.Pais || null,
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