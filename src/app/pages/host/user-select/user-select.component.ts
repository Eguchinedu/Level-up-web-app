import {
  Component,
  effect,
  ElementRef,
  ViewChild,
  AfterViewInit,
  ChangeDetectorRef,
  SimpleChanges,
} from '@angular/core';
import { animate } from 'motion';
import { BehaviorSubject } from 'rxjs';
import confetti from 'canvas-confetti';
import { Router } from '@angular/router';
import { GameService } from '../../../core/services/game.service';
import { StorageService } from '../../../core/services/storage.service';
import { SoundService } from '../../../core/services/sound.service';

@Component({
  selector: 'app-user-select',
  templateUrl: './user-select.component.html',
  styleUrls: ['./user-select.component.css'],
})
export class UserSelectComponent {
  isDisabled: boolean = true;
  episodeId!: string | null;
  userList: any[] = [];
  userJoined: boolean = true;
  currentScreen = new BehaviorSubject<'first' | 'second' | 'third' | 'last'>(
    'first'
  );
  usernames: string[] = ['zeus', 'john', 'mykes'];

  total = 0;
  selectedPlayer!: string;
  recentlyJoinedPlayer!: string;
  profileStack: string[] = [];
  maxProfiles = 2;
  private updateInterval: any;

  @ViewChild('totalCount') totalCount!: ElementRef;
  @ViewChild('profilejoinone', { static: false }) profilejoinone!: ElementRef;
  @ViewChild('profilejointwo', { static: false }) profilejointwo!: ElementRef;
  @ViewChild('profilejointhree', { static: false })
  profilejointhree!: ElementRef;
  @ViewChild('spinnerselect', { static: false }) spinnerselect!: ElementRef;
  @ViewChild('profilename', { static: false }) profilename!: ElementRef;

  ngOnInit() {
    this.episodeId = this._storageService.getHostEpisodeId();
    this.getParticipants();
this._soundService.play('introMessage');
    this.currentScreen.subscribe((screen) => {
      if (screen === 'second' || screen === 'first') {
        this.startAutoUpdate();
      } else {
        this.stopAutoUpdate();
      }
    });
  }

  ngOnDestroy() {
    this.stopAutoUpdate();
  }

  stopAutoUpdate() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }
  }

  startAutoUpdate() {
    if (this.updateInterval) return;
    this.updateInterval = setInterval(() => {
      this.getParticipants();
    }, 3000);
  }

  constructor(
    private cdr: ChangeDetectorRef,
    private _router: Router,
    private _gameService: GameService,
    private _storageService: StorageService,
    private _soundService: SoundService
  ) {}

  getParticipants() {
    if (!this.episodeId) return;
    this._gameService.getParticipants(this.episodeId).subscribe({
      next: (response) => {
        
        if (
          response.totalParticipantsInEpisode > 0 &&
          this.currentScreen.value !== 'third' &&
          this.currentScreen.value !== 'last'
        ) {
          this.currentScreen.next('second');
        }
        if (response.totalParticipantsInEpisode !== this.total) {
          this.animateTotalCount(response.totalParticipantsInEpisode);
          this.total = response.totalParticipantsInEpisode;
        }

        if (
          response.mostRecentlyAddedParticipantId &&
          response.mostRecentlyAddedParticipantId !== this.recentlyJoinedPlayer
        ) {
          this.recentlyJoinedPlayer = response.mostRecentlyAddedParticipantId;
          setTimeout(() => this.animateUserName(), 0);

          this.waitForanimateUserProfiles();
        }

        this.selectedPlayer = response.selectedParticipantId;
      },
      error: (err: Error) => {
      
      },
    });
  }

  animateUserName() {
    if (!this.profilename?.nativeElement || !this.recentlyJoinedPlayer) return;

    this.profilename.nativeElement.innerHTML = `@${this.recentlyJoinedPlayer} just joined`;

    animate(
      this.profilename.nativeElement,
      {
        opacity: [0, 1],
        y: ['20%', '0%'],
      },
      { duration: 0.8 }
    );
  }

  waitForanimateUserProfiles(retries = 10) {
    if (
      !this.profilejoinone?.nativeElement ||
      (!this.profilejoinone && !this.profilejointwo?.nativeElement) ||
      (!this.profilejointwo && !this.profilejointhree?.nativeElement) ||
      !this.profilejointhree
    ) {
      if (retries > 0) {
       
        setTimeout(() => this.waitForanimateUserProfiles(retries - 1), 100);
      } else {
        console.error('Profile element failed to initialize.');
      }
      return;
    }

    this.animateUserProfiles();
  }

  animateUserProfiles() {
    if (
      !this.profilejoinone?.nativeElement &&
      !this.profilejointwo?.nativeElement &&
      !this.profilejointhree?.nativeElement
    ) {
      return;
    }
    animate(
      this.profilejoinone.nativeElement,
      {
        scale: [1, 0.7],
        opacity: [0, 1, 0],
        y: ['20%', '0%', '-30%'],
      },
      { duration: 3, delay: 1 }
    );

    animate(
      this.profilejointwo.nativeElement,
      {
        scale: [1, 0.7],
        opacity: [0, 1],
        y: ['20%', '0%', '-30%'],
      },
      { duration: 3, delay: 2 }
    );

    animate(
      this.profilejointhree.nativeElement,
      {
        scale: [1.2, 1, 0.7],
        opacity: [0, 1],
        y: ['40%', '0%', '-30%'],
      },
      { duration: 3, delay: 3 }
    );

    setTimeout(() => {
      this.animateUserProfiles();
    }, 4000);
  }

  animateTotalCount(value: number) {
    if (!this.totalCount?.nativeElement) return;

    requestAnimationFrame(() => {
      this.totalCount.nativeElement.textContent = value.toString();

      animate(
        this.totalCount.nativeElement,
        {
          transform: ['translateY(-100%)', 'translateY(0)'],
          opacity: [0, 1],
        },
        {
          duration: 0.5,
          ease: 'easeInOut',
        }
      );
    });
  }

  spinWheel() {
    this.stopAutoUpdate();
    this.currentScreen.next('third');
    // this.getParticipants();
    this.waitForSpinnerAndAnimate();
  }

  waitForSpinnerAndAnimate(retries = 10) {
    if (!this.spinnerselect || !this.spinnerselect.nativeElement) {
      if (retries > 0) {
        console.warn('Spinner not ready, retrying...');
        setTimeout(() => this.waitForSpinnerAndAnimate(retries - 1), 100);
      } else {
        console.error('Spinner element failed to initialize.');
      }
      return;
    }

    this.animateSpinningWheel();
  }

  animateSpinningWheel() {
    if (!this.spinnerselect?.nativeElement) {
      console.error('Spinner element is not available.');
      return;
    }

    const animation = animate(
      this.spinnerselect.nativeElement,
      { rotate: [0, 360] },
      { duration: 0.3, repeat: Infinity, ease: 'linear' }
    );

    this._soundService.play('randomSelect');

    setTimeout(() => {
      this._gameService.getParticipants(this.episodeId!).subscribe({
        next: (response) => {
          this.selectedPlayer = response.selectedParticipantId;
          animation.stop();
          this.currentScreen.next('last');
          this.launchConfetti();
        },
        error: (err: Error) => {
          
        },
      });
    }, 17000);
  }

  launchConfetti(): void {
    const duration = 5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        startVelocity: 30,
        spread: 360,
        origin: {
          x: Math.random(),
          y: Math.random() - 0.2,
        },
      });
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }

  startGame() {
    this._router.navigate(['/host/game-rules']);
    this._storageService.storeParticipantId(this.selectedPlayer);
    this._soundService.play('congratulations');
  }
}
