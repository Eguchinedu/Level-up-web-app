import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { StorageService } from '../services/storage.service';

export const gameGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const storageService = inject(StorageService);
  const router = inject(Router);
  const episodeId = storageService.getHostEpisodeId();
  const playerId = storageService.getParticipantId();
  const isLoggedIn = storageService.isLoggedIn();

  if (episodeId && playerId) {
    return true; 
  }

  if (episodeId && !playerId) {
    router.navigate(['/host/pick-player']);
  } else {
    router.navigate(['/host/welcome']);
  }

  return false; 
};
