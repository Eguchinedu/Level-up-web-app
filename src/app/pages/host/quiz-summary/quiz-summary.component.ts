import {
  Component,
  ElementRef,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { Router } from '@angular/router';
import { animate, hover, stagger } from 'motion';
import { ISelect } from '../../../core/interfaces/game';
import { GameService } from '../../../core/services/game.service';
import { StorageService } from '../../../core/services/storage.service';
import { SoundService } from '../../../core/services/sound.service';

@Component({
  selector: 'app-quiz-summary',
  templateUrl: './quiz-summary.component.html',
  styleUrl: './quiz-summary.component.css',
})
export class QuizSummaryComponent {
  quizSummary: ISelect[] = [];
  isLoading: boolean = false;
  errorMsg!: string;
  episodeId!: string | null;
  participantId!: string | null;
  hasPlayedSound: boolean = false;
  private SOUND_PLAYED_KEY = 'quiz-summary-sound-played';

  constructor(
    private _router: Router,

    private _storageService: StorageService,
    private _gameService: GameService,
    private _soundService: SoundService
  ) {}

  @ViewChildren('summaryCard') summaryCards!: QueryList<ElementRef>;

  ngOnInit(): void {
    this.episodeId = this._storageService.getHostEpisodeId();
    this.participantId = this._storageService.getParticipantId();

    if (this.episodeId && this.participantId) {
      this.getQuizSummary();
    } else {
      this._router.navigate(['/host/welcome']);
    }
  }

  getClass(quiz: ISelect) {
    if (quiz.responseStatus === 2) {
      return `bg-buttonGd001`;
    }

    return `bg-buttonGd005`;
  }

  // ngAfterViewInit() {
  //   setTimeout(() => this.animateSummaryCards(), 0);
  // }

  getQuizSummary() {
    this.isLoading = true;
    this._gameService
      .getQuestionPrizes({
        episodeId: this.episodeId!,
        participantId: this.participantId!,
      })
      .subscribe({
        next: (response) => {
          if (response.success === true) {
            this.quizSummary = response.data || [];

            setTimeout(() => this.animateSummaryCards(), 0);
            const correctAnswers = this.quizSummary.filter(
              (quiz) => quiz.responseStatus === 2
            ).length;

            const somePrizesUnclaimed = this.quizSummary.some(
              (quiz) => quiz.prizeAmount <= 0
            );

            const soundPlayedKey = `${this.SOUND_PLAYED_KEY}_${this.episodeId}_${this.participantId}`;
            const hasPlayed =
              this._storageService.getSoundPlayedKey(soundPlayedKey);

            if (!hasPlayed && somePrizesUnclaimed) {
              if (correctAnswers === 5) {
                this._soundService.play('fiveFive');
              } else {
                this._soundService.play('fiveBelow');
              }

              this._storageService.storeSoundPlayedKey(soundPlayedKey, 'true');
            }
            this.isLoading = false;
          } else {
            this.errorMsg = response.errorReason;
            this.isLoading = false;
          }
        },
        error: (err: Error) => {
          this.errorMsg = 'Failed to retrieve quiz results';
        },
      });
  }

  animateSummaryCards() {
    const elements = this.summaryCards.toArray().map((el) => el.nativeElement);

    if (!elements || elements.length === 0) {
      console.warn('No valid elements to animate.');
      return;
    }

    animate(
      elements,
      { opacity: [0, 1], y: [40, 0] },
      {
        duration: 0.5,
        delay: stagger(0.2),
        ease: 'easeInOut',
      }
    );
    hover(elements, (element) => {
      const animation = animate(element, { scale: 1.1 });

      return () => animate(element, { scale: 1 });
    });
  }

  get canContinue(): boolean {
    const filteredQuizzes = this.quizSummary.filter(
      (quiz) => quiz.responseStatus === 2
    );

    const allFailed = this.quizSummary.every(
      (quiz) => quiz.responseStatus === 3
    );

    return allFailed || filteredQuizzes.every((quiz) => quiz.prizeAmount > 0);
  }

  navigateToGameSummary() {
    this._router.navigate(['/host/game-summary']);
  }
}
