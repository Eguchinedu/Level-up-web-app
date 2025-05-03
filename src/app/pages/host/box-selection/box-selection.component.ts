import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { animate, hover, stagger } from 'motion';
import { IGetPrize } from '../../../core/interfaces/game';
import { ActivatedRoute, Router } from '@angular/router';
import { GameService } from '../../../core/services/game.service';
import { StorageService } from '../../../core/services/storage.service';
import { SoundService } from '../../../core/services/sound.service';

@Component({
  selector: 'app-box-selection',
  templateUrl: './box-selection.component.html',
  styleUrl: './box-selection.component.css',
})
export class BoxSelectionComponent {
  prizeBoxes!: IGetPrize[];

  @ViewChildren('prizebox') prizebox!: QueryList<ElementRef>;
  showPrizeModal: boolean = false;
  currentBox!: IGetPrize;
  isLoading: boolean = false;
  errorMsg!: string;
  episodeId!: string | null;
  quizId!: string | null;
  participantId!: string | null;
  selectionLeft!: number;

  constructor(
    private _router: Router,
    private _route: ActivatedRoute,
    private _storageService: StorageService,
    private _gameService: GameService,
    private _soundService: SoundService
  ) {}

  ngOnInit(): void {
    this.episodeId = this._storageService.getHostEpisodeId();
    this.participantId = this._storageService.getParticipantId();

    this._route.paramMap.subscribe((params) => {
      const id = params.get('quizId');
      if (!id) return;
      this.quizId = id;
    });

    if (this.episodeId && this.participantId) {
      this.getPrizeBoxes();
    } else {
      this._router.navigate(['/host/welcome']);
    }
  }

  // ngAfterViewInit() {
  //   setTimeout(() => this.animateSummaryCards(), 0);
  // }

  getClass(quiz: IGetPrize) {
    if (quiz.isSelected === true) {
      return `bg-disabledGd`;
    }

    return `bg-buttonGd001`;
  }

  getPrizeBoxes() {
    this.isLoading = true;
    this._gameService
      .getPrizes({
        episodeId: this.episodeId!,
        participantId: this.participantId!,
        quizId: this.quizId!,
      })
      .subscribe({
        next: (response) => {
          if (response.success === true) {
            this.prizeBoxes = response.data.prizes || [];
            this.selectionLeft = response.data.selectionLeft || 0;
            this._soundService.play('pickNumber');
            setTimeout(() => this.animatePrizeBoxes(), 0);

            this.isLoading = false;
          } else {
            this.errorMsg = response.errorReason;
            this.isLoading = false;
          }
        },
        error: (err: Error) => {
          this.errorMsg = 'Failed to retrieve prize boxes';
        },
      });
  }

  animatePrizeBoxes() {
    const elements = this.prizebox.toArray().map((el) => el.nativeElement);

    if (!elements || elements.length === 0) {
      console.warn('No valid elements to animate.');
      return;
    }

    animate(
      elements,
      { opacity: [0, 1], y: [40, 0] },
      {
        duration: 0.4,
        delay: stagger(0.05),
        ease: 'easeInOut',
      }
    );
    hover(elements, (element) => {
      const animation = animate(element, { scale: 1.2 });

      return () => animate(element, { scale: 1 });
    });
  }

  openBox(box: IGetPrize) {
    if (box.isSelected === true) return;
    this.currentBox = box;
    this.showPrizeModal = true;
  }

  closePrizeModal() {
    this.showPrizeModal = false;
  }
}
