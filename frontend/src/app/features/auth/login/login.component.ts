import { Component, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatCheckboxModule,
    MatSnackBarModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  readonly hidePassword = signal(true);
  readonly failedAttempts = signal(0);
  readonly requireRecaptcha = computed(() => this.failedAttempts() >= 3);

  readonly loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    rememberMe: [true]
  });

  constructor() {
    effect(() => {
      if (this.requireRecaptcha()) {
        this.snackBar.open(
          'Se activará un reCAPTCHA en el siguiente intento para proteger tu acceso.',
          'Entendido',
          { duration: 4000 }
        );
      }
    });
  }

  togglePasswordVisibility(): void {
    this.hidePassword.update((value) => !value);
  }

  submit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.getRawValue();
    // TODO: Replace with real authentication service.
    console.info('Attempting login with', { email, passwordMasked: '*'.repeat(password.length) });

    const loginSuccessful = false;

    if (!loginSuccessful) {
      this.failedAttempts.update((attempts) => attempts + 1);
      this.snackBar.open(
        'Credenciales no válidas. Revisa tu correo y contraseña.',
        'Cerrar',
        { duration: 3000 }
      );
    } else {
      this.failedAttempts.set(0);
    }
  }
}
