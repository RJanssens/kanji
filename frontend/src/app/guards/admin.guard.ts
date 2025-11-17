import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = async (route, state) => {
  const authService = inject(AuthService);

  // Ensure auth service is configured first
  await authService.isAuthenticated();

  if (authService.isAdmin()) {
    return true;
  }

  // Return false to deny access (router will handle redirect via authGuard)
  return false;
};
