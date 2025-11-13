import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AsyncPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-email-verification',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    RouterLink,
    AsyncPipe,
    DatePipe
  ],
  templateUrl: './email-verification.component.html',
  styleUrl: './email-verification.component.scss'
})
export class EmailVerificationComponent {
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly email = signal('usuario@empresa.com');
  readonly lastSentAt = signal(new Date());

  resend(): void {
    this.lastSentAt.set(new Date());
    // TODO: connect to backend endpoint
    console.info('Reenviando correo de verificación a', this.email());
    this.snackBar.open('Hemos reenviado el correo de verificación.', 'Cerrar', {
      duration: 3000
    });
  }

  changeEmail(): void {
    this.router.navigate(['/auth/register']);
  }
}
