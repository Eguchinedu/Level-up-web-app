import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { ILogin, ILoginRes } from '../interfaces/auth';
import { environment } from '../../../environments/environment.development';
import { APIConstant } from '../constants/APIConstants';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(
    private http: HttpClient,
    private router: Router,
    private storageService: StorageService
  ) {}

  login(data: ILogin): Observable<ILoginRes> {
    return this.http.post<ILoginRes>(
      environment.baseUrl + APIConstant.AUTH.LOGIN,
      data
    );
  }

  logout() {
    this.storageService.clearStorage();
    this.router.navigate(['/auth/login']);
  }
}
