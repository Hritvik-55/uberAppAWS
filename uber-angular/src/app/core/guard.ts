import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './service/auth';
import { Role } from './models';

export const authGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);

  return auth.isLoggedIn() ? true : router.createUrlTree(['/login'])
};

export const roleGuard = (role: Role): CanActivateFn => () => {
  const auth = inject(Auth);
  const router = inject(Router);

  return auth.hasRole(role) ? true : router.createUrlTree(['/'])


}
