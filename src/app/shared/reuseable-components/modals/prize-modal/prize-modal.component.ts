import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import confetti from 'canvas-confetti';
import { animate } from 'motion';
import { IGetPrize } from '../../../../core/interfaces/game';
import { GameService } from '../../../../core/services/game.service';
import { SoundService } from '../../../../core/services/sound.service';

@Component({
  selector: 'app-prize-modal',
  templateUrl: './prize-modal.component.html',
  styleUrl: './prize-modal.component.css',
})
export class PrizeModalComponent {
  @Input() showModal: boolean = false;
  @Input() quizId!: string | null;
  @Input() participantId!: string | null;
  @Input() box!: IGetPrize;

  @Output() close = new EventEmitter<void>();
  isFlipped: boolean = false;
  isLoading: boolean = false;
  errorMsg!: string;

  constructor(
    private _router: Router,
    private _gameService: GameService,
    private _soundService: SoundService
  ) {}

  closeModal() {
    this.isFlipped = false;

    this.close.emit();
    this._router.navigate(['/host/quiz-summary']);
  }

  @ViewChild('card', { static: false }) card!: ElementRef;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['showModal'] && changes['showModal'].currentValue) {
      if (this.card) {
        this.animateCard();
      }
    }
  }

  handleYesClick(): void {
    this.pickPrize();
  }

  handleNoClick(): void {
    this.isFlipped = false;

    this.close.emit();
  }

  pickPrize() {
    this.isLoading = true;
    if (!this.box) return;
    this._gameService
      .pickPrize({
        episodeId: this.box.episodeId,
        participantId: this.participantId!,
        quizId: this.quizId!,
        prizeId: this.box.prizeId,
      })
      .subscribe({
        next: (response) => {
          if (response.success === true) {
            this.isFlipped = true;

            setTimeout(() => {
              this.launchConfetti();
              this.playPrizeSound();
            }, 1000);

            this.isLoading = false;
          } else {
            this.errorMsg = response.errorReason;
            this.isLoading = false;
          }
        },
        error: (err: Error) => {
          this.errorMsg = 'Failed to pick prize box';
          this.isLoading = false;
        },
      });
  }
  animateCard() {
    animate(
      this.card.nativeElement,
      {
        opacity: [0, 1],
        y: ['20%', '0%'],
      },
      { duration: 0.3 }
    );
  }

  launchConfetti(): void {
    const duration = 1 * 1000;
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

  private playPrizeSound(): void {
    if (!this.box) return;

    switch (this.box.prizeAmount) {
      case 1000:
        this._soundService.play('sound1k');
        break;
      case 2000:
        this._soundService.play('sound2k');
        break;
      case 5000:
        this._soundService.play('sound5k');
        break;
      case 10000:
        this._soundService.play('sound10k');
        break;
      default:
        break;
    }
  }
}
