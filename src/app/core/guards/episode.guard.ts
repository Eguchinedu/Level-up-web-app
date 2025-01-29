import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { StorageService } from '../services/storage.service';

export const episodeGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const storageService = inject(StorageService);
  const router = inject(Router);
  const episodeId = storageService.getHostEpisodeId();
  const playerId = storageService.getParticipantId();
  const isLoggedIn = storageService.isLoggedIn();

  if (!episodeId) {
    router.navigate(['/host/welcome']);
    return false;
  } else {
    return true;
  }
};
