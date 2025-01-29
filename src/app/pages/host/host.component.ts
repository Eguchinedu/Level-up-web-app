import { Component } from '@angular/core';
import { StorageService } from '../../core/services/storage.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-host',
  templateUrl: './host.component.html',
  styleUrl: './host.component.css',
})
export class HostComponent {
  showLogout: boolean = false;
  constructor(
    private _storageService: StorageService,
    private _authService: AuthService
  ) {}

  ngOnInit(): void {
    this._storageService.setPlayerRole('host');

    const isLoggedIn = this._storageService.isLoggedIn();
    if (isLoggedIn) {
      this.showLogout = true;
    }
  }

  logOut() {
    this._authService.logout();
  }
}
