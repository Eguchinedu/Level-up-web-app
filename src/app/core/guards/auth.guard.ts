import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { StorageService } from '../services/storage.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const storageService = inject(StorageService);
  const router = inject(Router);
  const role = storageService.getPlayerRole();
  const isLoggedIn = storageService.isLoggedIn();

  if (role === 'player') {
    router.navigate(['/404']);
    return false;
  }

  if (role === 'host' && isLoggedIn) {
    router.navigate(['/host']);
    return false;
  }

  return true;
};
