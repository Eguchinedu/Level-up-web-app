import { Component } from '@angular/core';
import { Router } from '@angular/router';
import confetti from 'canvas-confetti';
import { ICalcTotalPrize } from '../../../core/interfaces/game';
import { GameService } from '../../../core/services/game.service';
import { StorageService } from '../../../core/services/storage.service';
import { SoundService } from '../../../core/services/sound.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-game-summary',
  templateUrl: './game-summary.component.html',
  styleUrl: './game-summary.component.css',
})
export class GameSummaryComponent {
  gameSummary!: ICalcTotalPrize;
  isLoading: boolean = false;
  errorMsg!: string;
  episodeId!: string | null;
  participantId!: string | null;
  isWon: boolean = true;
  message: string = '';
  private confettiStop = false;

  showEndShowConfirmModal: boolean = false;
  showEndShowModal: boolean = false;

  constructor(
    private _router: Router,
    private _storageService: StorageService,
    private _gameService: GameService,
    private _soundService: SoundService,
    private _authService: AuthService,
    
  ) {}

  startNewRound() {
    this._router.navigate(['/host/pick-player']);
    this._storageService.removeParticipantId();
    localStorage.removeItem('quizState');
  }

  closeEndShowConfirmModal() {
    this.showEndShowConfirmModal = false;
    this.showEndShowModal = true;
  }
  logout() {
    this.showEndShowConfirmModal = false;
    this.showEndShowModal = false;
    this._authService.logout();
  }

  closeEndShowModal() {
    this.showEndShowModal = false;
  }
  endGame() {
   this.showEndShowConfirmModal = true;
  }

  ngOnInit(): void {
    this.episodeId = this._storageService.getHostEpisodeId();
    this.participantId = this._storageService.getParticipantId();

    if (this.episodeId && this.participantId) {
      this.getGameSummary();
    } else {
      this._router.navigate(['/host/welcome']);
    }
  }

  getGameSummary() {
    this.isLoading = true;
    this._gameService
      .calcTotalPrize({
        episodeId: this.episodeId!,
        participantId: this.participantId!,
      })
      .subscribe({
        next: (response) => {
          this._soundService.play('outroMessage');
          if (response.success === true) {
            this.gameSummary = response.data;
            if (response.data.totalPrizeAmount > 0) {
              setTimeout(() => this.launchConfetti(), 0);
              this.isWon = true;
              this.message = 'congratulations';
            } else {
              this.isWon = false;
              this.message = '🍀 Better luck next time! 🍀';
            }

            this.isLoading = false;
          } else {
            this.errorMsg = response.errorReason;
            this.isLoading = false;
          }
        },
        error: (err: Error) => {
          this.errorMsg = 'Failed to retrieve game results';
        },
      });
  }

  // launchConfetti(): void {
  //   const duration = 7 * 1000;
  //   const end = Date.now() + duration;

  //   const frame = () => {
  //     confetti({
  //       particleCount: 5,
  //       startVelocity: 30,
  //       spread: 360,
  //       origin: {
  //         x: Math.random(),
  //         y: Math.random() - 0.2,
  //       },
  //     });
  //     if (Date.now() < end) {
  //       requestAnimationFrame(frame);
  //     }
  //   };

  //   frame();
  // }
  launchConfetti(): void {
    const frame = () => {
      if (this.confettiStop) return;

      confetti({
        particleCount: 2,
        startVelocity: 25,
        spread: 360,
        origin: {
          x: Math.random(),
          y: Math.random() - 0.2,
        },
      });

      requestAnimationFrame(frame);
    };

    frame();
  }
  ngOnDestroy(): void {
    this.confettiStop = true;
  }
}
