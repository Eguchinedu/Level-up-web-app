import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { StorageService } from '../services/storage.service';
import { catchError, throwError } from 'rxjs';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const storageService = inject(StorageService);
  const accessToken = storageService.getTokenLocal();

  const modifiedRequest = accessToken
    ? req.clone({ setHeaders: { Authorization: `Bearer ${accessToken}` } })
    : req;

  return next(modifiedRequest).pipe(
    catchError((error) => {
      if (error.status === 401) {
        console.error('Unauthorized request, logging out.');

        authService.logout();
      }
      return throwError(() => error);
    })
  );
};
