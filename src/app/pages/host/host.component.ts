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
  showPlayMusicButton: boolean = false;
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
    }
  }

  get isMuted(): boolean {
    return this._soundService.isSoundMuted();
  }

  ngOnInit(): void {
    setTimeout(() => {
      if (
        !this._soundService['bgAudio'] ||
        this._soundService['bgAudio'].paused
      ) {
        this.showPlayMusicButton = true;
      }
    }, 200);

    const isLoggedIn = this._storageService.isLoggedIn();
    if (isLoggedIn) {
      this.showLogout = true;
    }

    this._router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.hideButtons = this.hiddenRoutes.includes(event.url);
      }
    });
  }

  repickPlayer() {
    this._storageService.removeParticipantId();
    this._soundService.stopEffect();

    this._router.navigate(['/host/pick-player']);
  }

  logOut() {
    this._authService.logout();
    this._soundService.stopAllAudio();
  }

  playBackgroundMusic(): void {
    this._soundService.playBackgroundMusic('gameStart');
    this.showPlayMusicButton = false;
  }
}
