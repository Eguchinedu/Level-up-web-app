import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { animate } from 'motion';
import { GameService } from '../../../core/services/game.service';
import { StorageService } from '../../../core/services/storage.service';

@Component({
  selector: 'app-player-join',
  templateUrl: './player-join.component.html',
  styleUrl: './player-join.component.css',
})
export class PlayerJoinComponent {
  todayDate: Date = new Date();
  joinForm!: FormGroup;
  isSubmitted: boolean = false;
  isGameToday: boolean = true;
  errorMsg!: string;
  isLoading: boolean = false;
  episodeId: string = '';

  constructor(
    private fb: FormBuilder,
    private _router: Router,
    private _gameService: GameService,
    private _route: ActivatedRoute,
    private _storageService: StorageService
  ) {
    this.joinForm = this.fb.group({
      participantId: ['', [Validators.required]],
      episodeId: ['', [Validators.required]],
    });
  }

  @ViewChild('noshow', { static: false }) noshow!: ElementRef;

  ngOnInit(): void {
    this._route.paramMap.subscribe((params) => {
      const id = params.get('episodeId');
      if (!id) return;
      this.episodeId = id;
      this._storageService.storePlayerEpisodeId(this.episodeId);

      const episodeIdPattern = /^[a-z0-9]{3}-[a-z0-9]{4}-[a-z0-9]{3}$/i;

      if (!this.episodeId || !episodeIdPattern.test(this.episodeId.trim())) {
        this.isGameToday = false;
      } else {
        this.isGameToday = true;
        this.joinForm.controls['episodeId'].setValue(this.episodeId);
      }

    });
  }

  ngAfterViewInit() {
    this.animateNoShow();
  }

  animateNoShow() {
    if (!this.noshow?.nativeElement) {
      return;
    }
    animate(
      this.noshow.nativeElement,
      {
        opacity: [0, 1],
        y: ['20%', '0%'],
      },
      { duration: 0.8 }
    );
  }

  submitForm() {
    console.log(this.joinForm.getRawValue());
    if (this.joinForm.valid) {
      this.isLoading = true;
      const form = this.joinForm.getRawValue();
      this._gameService.addParticipants(form).subscribe({
        next: (response) => {
          if (response.success === true) {
            this.isSubmitted = true;
            setTimeout(() => {
              this.isSubmitted = false;
              this.isLoading = false;
              this.joinForm.controls['participantId'].setValue('');
            }, 3000);
          } else {
            this.errorMsg = response.errorReason;
            this.isLoading = false;
          }
        },
        error: (error: Error) => {
          this.errorMsg = 'Failed to register username';
          this.isLoading = false;
        },
      });
    } else {
      this.errorMsg = 'Username is Required';
      this.isLoading = false;
      return;
    }
  }
}
