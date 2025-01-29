import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { StorageService } from '../services/storage.service';

export const hostGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const storageService = inject(StorageService);
  const router = inject(Router);
  const role = storageService.getPlayerRole();
  const isLoggedIn = storageService.isLoggedIn();

  if (role === 'host' && isLoggedIn) {
    return true;
  }

  if (role !== 'host') {
    router.navigate(['/404']);
  } else if (role === 'host' && !isLoggedIn) {
    router.navigate(['/auth/login']);
  }

  return false;
};
