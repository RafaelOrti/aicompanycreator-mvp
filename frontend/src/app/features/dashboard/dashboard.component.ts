import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { AuthSessionService } from '../../core/services/auth-session.service';
import { ROLE_NAVIGATION, RoleNavigation } from '../../shared/navigation';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  private readonly authSession = inject(AuthSessionService);

  readonly user = computed(() => this.authSession.currentUser());
  readonly roleNavigation: ReadonlyArray<RoleNavigation> = ROLE_NAVIGATION;
  readonly availableSections = computed(() =>
    this.roleNavigation.filter((section) => this.authSession.roles().includes(section.role))
  );
}



