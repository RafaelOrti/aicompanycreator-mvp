import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { AuthSessionService } from './core/services/auth-session.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatDividerModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  private readonly authSession = inject(AuthSessionService);

  readonly isAuthenticated = computed(() => this.authSession.isAuthenticated());
  readonly currentUser = computed(() => this.authSession.currentUser());
  readonly roleNavigation = computed(() => this.authSession.getAccessibleNavigation());
  readonly currentYear = new Date().getFullYear();

  logout(): void {
    this.authSession.logout();
  }
}
