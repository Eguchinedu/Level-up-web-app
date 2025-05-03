import { Component } from '@angular/core';
import { StorageService } from '../../core/services/storage.service';
import { AuthService } from '../../core/services/auth.service';
import { NavigationEnd, Router } from '@angular/router';
import { SoundService } from '../../core/services/sound.service';

@Component({
  selector: 'app-host',
  templateUrl: './host.component.html',
  styleUrl: './host.component.css',
})
export class HostComponent {
  showLogout: boolean = false;
  participantId!: string | null;
  hideButtons: boolean = false;
  private hiddenRoutes: string[] = ['/host/welcome', '/host/pick-player'];
  constructor(
    private _storageService: StorageService,
    private _authService: AuthService,
    private _router: Router,
    private _soundService: SoundService
  ) {
    this.participantId = this._storageService.getParticipantId();
  }

  toggleSound(): void {
    this._soundService.toggleMute();

    if (this._soundService.isSoundMuted()) {
      this._soundService.pauseAudio();
    } else {
      // Resume whatever sound was playing before muting
      // No need to call `play()` here — it resumes automatically in `setMute(false)`
    }
  }

  get isMuted(): boolean {
    return this._soundService.isSoundMuted();
  }

  ngOnInit(): void {
    const isLoggedIn = this._storageService.isLoggedIn();
    if (isLoggedIn) {
      this.showLogout = true;
    }

    this._router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.hideButtons = this.hiddenRoutes.includes(event.url);
        console.log(this.hideButtons);
      }
    });
  }

  repickPlayer() {
    this._storageService.removeParticipantId();
    this._router.navigate(['/host/pick-player']);
  }

  logOut() {
    this._authService.logout();
    this._soundService.stopAllAudio();
  }
}
