import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormField } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Auth } from '../../core/service/auth';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [ReactiveFormsModule, MatFormField, MatInputModule, MatButtonModule,],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder).nonNullable;
  private auth = inject(Auth);
  saving = signal(false);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  })

  login() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving.set(true);
    const email = this.form.getRawValue().email;
    const password = this.form.getRawValue().password;
    this.auth.login(email, password).subscribe({
      next: () => {
        const target = this.auth.hasRole('DRIVER') ? '/driver' : '/rider'
        this.router.navigate([target])
      },
      error: (e: Error) => { this.saving.set(false); this.snackBar.open(e.message, 'Close', { duration: 4000 }) }
    })

  }

}

