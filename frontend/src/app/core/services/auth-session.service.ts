import { Injectable, computed, signal } from '@angular/core';
import { RoleNavigation, ROLE_NAVIGATION, UserRole } from '../../shared/navigation';

export interface AuthUser {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly roles: ReadonlyArray<UserRole>;
}

@Injectable({ providedIn: 'root' })
export class AuthSessionService {
  private readonly userSignal = signal<AuthUser | null>(null);

  readonly currentUser = computed(() => this.userSignal());
  readonly isAuthenticated = computed(() => this.userSignal() !== null);
  readonly roles = computed(() => this.userSignal()?.roles ?? []);

  login(email: string, password: string): boolean {
    const normalizedEmail = email.trim().toLowerCase();

    const user = this.resolveUserFromEmail(normalizedEmail);

    if (!user) {
      return false;
    }

    // TODO: Integrate password verification with backend auth.
    this.userSignal.set(user);
    console.info('Sesión iniciada para', user);
    return true;
  }

  logout(): void {
    this.userSignal.set(null);
  }

  hasAnyRole(requiredRoles: ReadonlyArray<UserRole>): boolean {
    const assignedRoles = this.roles();
    return requiredRoles.some((role) => assignedRoles.includes(role));
  }

  getAccessibleNavigation(): ReadonlyArray<RoleNavigation> {
    const userRoles = this.roles();
    return ROLE_NAVIGATION.filter((entry) => userRoles.includes(entry.role));
  }

  private resolveUserFromEmail(email: string): AuthUser | null {
    if (!email) {
      return null;
    }

    const roles = new Set<UserRole>();

    if (email.includes('admin') || email.includes('sofia')) {
      roles.add('admin');
    }

    if (email.includes('proveedor') || email.includes('provider') || email.includes('laura')) {
      roles.add('provider');
    }

    if (email.includes('cliente') || email.includes('client') || email.includes('ana')) {
      roles.add('client');
    }

    if (roles.size === 0) {
      // Demo fallback: grant client role to unknown emails for exploration purposes.
      roles.add('client');
    }

    return {
      id: `user-${Date.now()}`,
      email,
      name: this.buildDisplayName(email),
      roles: Array.from(roles)
    };
  }

  private buildDisplayName(email: string): string {
    const [localPart] = email.split('@');
    return localPart
      .split(/[.\-_]/)
      .map((chunk) => chunk.charAt(0).toUpperCase() + chunk.slice(1))
      .join(' ');
  }
}



