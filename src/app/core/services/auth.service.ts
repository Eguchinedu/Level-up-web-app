import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { ILogin, ILoginRes } from '../interfaces/auth';
import { environment } from '../../../environments/environment.development';
import { APIConstant } from '../constants/APIConstants';
import { catchError, Observable, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { SoundService } from './sound.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(
    private http: HttpClient,
    private router: Router,
    private storageService: StorageService,
    private _soundService: SoundService
  ) {}

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Something went wrong. Please try again later.';

    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else if (error.status === 0) {
      errorMessage =
        'No response from the server. Please check your connection or try again later.';
      localStorage.setItem('lastUrl', this.router.url);

      this.router.navigate(['/error'], {
        queryParams: { message: errorMessage },
      });
    } else {
      errorMessage = `Error ${error.status}: ${error.message}`;
    }

    return throwError(() => new Error(errorMessage));
  }
  login(data: ILogin): Observable<ILoginRes> {
    return this.http
      .post<ILoginRes>(environment.baseUrl + APIConstant.AUTH.LOGIN, data)
      .pipe(catchError((error) => this.handleError(error)));
  }

  logout() {
    this.storageService.clearStorage();
    this.router.navigate(['/auth/login']);
    this._soundService.stopAllAudio();
    localStorage.removeItem('lastBgMusicKey');

  }
}
