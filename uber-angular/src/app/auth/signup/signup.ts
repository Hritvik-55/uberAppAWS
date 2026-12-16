import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../core/service/auth';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatFormField, MatInputModule } from '@angular/material/input';

@Component({
  imports: [ReactiveFormsModule, MatInputModule, MatFormField, MatButtonModule, RouterLink],
  selector: 'app-signup',
  styleUrl: './signup.scss',
  templateUrl: './signup.html',
})
export class Signup {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly auth = inject(Auth);
  saving = signal(false);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  form = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  signUp() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving.set(true);
    this.auth.signUp(this.form.getRawValue()).subscribe({
      next: () => {
        this.snackBar.open("Account Created", 'Close', { duration: 4000 });
        this.router.navigate(['/login']);
      },
      error: (e: Error) => {
        this.saving.set(false);
        this.snackBar.open(e.message, 'Close', { duration: 4000 });

      }

    })
  }
}
