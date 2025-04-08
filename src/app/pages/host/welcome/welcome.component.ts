import { Component, ElementRef, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { animate } from 'motion';
import { GameService } from '../../../core/services/game.service';
import { Clipboard } from '@angular/cdk/clipboard';
import { StorageService } from '../../../core/services/storage.service';
import { IGetPrize } from '../../../core/interfaces/game';
import { SoundService } from '../../../core/services/sound.service';
import { GameConstants } from '../../../core/constants/gameConstants';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css',
})
export class WelcomeComponent {
  todayDate: Date = new Date();
  episodeId!: string;
  isLoading: boolean = false;
  isDisabled: boolean = false;
  errorMsg!: string;
  copySuccess = false;
  logo = viewChild.required<ElementRef>('logo');
  coin_one = viewChild.required<ElementRef>('coin_one');
  coin_two = viewChild.required<ElementRef>('coin_two');
  trophy = viewChild.required<ElementRef>('trophy');
  content_one = viewChild.required<ElementRef>('content_one');
  content_two = viewChild.required<ElementRef>('content_two');
  background = viewChild.required<ElementRef>('background');

  constructor(
    private _router: Router,
    private _gameService: GameService,
    private _storageService: StorageService,
    private clipboard: Clipboard,
    private _soundService: SoundService
  ) {}

  ngOnInit() {
    this._soundService.playGameStartSound();
    this._storageService.removeHostEpisodeId();
    this._storageService.removeParticipantId();
    localStorage.removeItem('quizState');
    this.getEpisodeId();
    animate(
      this.logo().nativeElement,
      {
        y: ['-50%', '50%', '0%'],
      },
      { duration: 7 }
    );

    animate(
      this.coin_one().nativeElement,
      {
        x: ['-50%', '0%'],
      },
      { duration: 1 }
    );

    animate(
      this.coin_two().nativeElement,
      {
        x: ['50%', '0%'],
      },
      { duration: 1 }
    );

    animate(
      this.trophy().nativeElement,
      {
        y: ['50%', '0%'],
      },
      { duration: 1 }
    );
  }
  ngOnDestroy(): void {
    this._soundService.stopAudio(); 
  }

  getEpisodeId() {
    this.isLoading = true;
    this.isDisabled = true;
    this._gameService.generateUrl().subscribe({
      next: (response) => {
        if (response.success === true) {
          this.episodeId = response.data;
          this.isDisabled = false;
          this.isLoading = false;
        } else {
          this.errorMsg = response.errorReason;
          this.isLoading = false;
        }
      },
      error: (err: Error) => {
        this.isLoading = false;
        this.errorMsg = 'Failed to load episode id';
      },
    });
  }

  copyToClipboard() {
    if (this.episodeId) {
      const url = `${GameConstants.joinLink}${this.episodeId}`;
      this.clipboard.copy(url);
      this.copySuccess = true;

      setTimeout(() => {
        this.copySuccess = false;
      }, 3000);
    } else {
      this.errorMsg = 'No URL available to copy.';
    }
  }

  ngAfterViewInit() {
    animate(
      this.background().nativeElement,
      {
        background: [
          ' linear-gradient(353.32deg, #21DFEB 2.63%, #35BDF0 39.09%, #5692FA 79.5%, #675CFF 100.88%)',
          ' linear-gradient(353.32deg, #21DFEB 2.63%, #35BDF0 39.09%, #5692FA 79.5%, #675CFF 100.88%)',
          'linear-gradient(357.04deg, #ED3BA4 -54.79%, #EE6F60 -50.68%, #6E55BE 26.61%, #4B34A6 66.91%, #E46B44 98.83%)',
        ],
      },
      { duration: 8, ease: 'easeInOut' }
    );

    animate(
      this.content_one().nativeElement,
      {
        opacity: [1, 0],
      },
      { duration: 1, ease: 'easeOut', delay: 4 }
    );
    animate(
      this.content_two().nativeElement,
      {
        opacity: [0, 1],
      },
      { duration: 1, ease: 'easeIn', delay: 4 }
    );
  }

  nextPage() {
    if (this.episodeId) {
      this._storageService.storeHostEpisodeId(this.episodeId);
      this._router.navigate(['/host/pick-player']);
    } else {
      this.errorMsg = 'No episode Id found';
    }
  }
}
