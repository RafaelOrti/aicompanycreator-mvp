import { inject } from '@angular/core';
import { CanActivateFn, CanActivateChildFn, Router } from '@angular/router';
import { AuthSessionService } from './auth-session.service';
import { UserRole } from '../../shared/navigation';

export const authGuard: CanActivateFn = () => {
  const authSession = inject(AuthSessionService);
  const router = inject(Router);

  if (authSession.isAuthenticated()) {
    return true;
  }

  router.navigate(['/']);
  return false;
};

export const roleGuard: CanActivateFn = (route, _state) => {
  const authSession = inject(AuthSessionService);
  const router = inject(Router);

  if (!authSession.isAuthenticated()) {
    router.navigate(['/']);
    return false;
  }

  const requiredRoles = (route.data?.['requiredRoles'] ?? []) as ReadonlyArray<UserRole>;

  if (requiredRoles.length === 0 || authSession.hasAnyRole(requiredRoles)) {
    return true;
  }

  router.navigate(['/dashboard']);
  return false;
};

export const roleChildGuard: CanActivateChildFn = (route, state) => roleGuard(route, state);

