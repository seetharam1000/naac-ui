import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const signedInGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.currentUser ? true : inject(Router).createUrlTree(['/login']);
};

export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  if (!auth.currentUser) return inject(Router).createUrlTree(['/login']);
  return auth.currentUser.role === 'ADMIN'
    ? true
    : inject(Router).createUrlTree(['/profile']);
};
