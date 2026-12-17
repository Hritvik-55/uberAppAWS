import { Component, inject, input, output } from '@angular/core';
import { PointDTO } from '../../core/models';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule],
  selector: 'app-point-input',
  styleUrl: './point-input.scss',
  templateUrl: './point-input.html',
})
export class PointInput {
  label = input<string>('');
  pointChange = output<PointDTO | null>();

  private readonly fb = inject(FormBuilder);

  form = this.fb.group({
    latitude: [null as number | null, [Validators.required, Validators.min(-90), Validators.max(90)]],
    longitude: [null as number | null, [Validators.min(-180), Validators.max(180), Validators.required]]

  });

  passCoords() {
    if (this.form.invalid) {
      this.pointChange.emit(null);
      return;
    }
    const { longitude, latitude } = this.form.getRawValue();

    const point: PointDTO = { type: 'Point', coordinates: [longitude!, latitude!] }

    this.pointChange.emit(point);
  }


}
