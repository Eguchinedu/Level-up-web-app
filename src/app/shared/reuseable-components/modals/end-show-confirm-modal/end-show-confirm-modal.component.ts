import { Component, ElementRef, EventEmitter, Input, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import confetti from 'canvas-confetti';
import { animate } from 'motion';
import { GameService } from '../../../../core/services/game.service';
import { SoundService } from '../../../../core/services/sound.service';

@Component({
  selector: 'app-end-show-confirm-modal',
  templateUrl: './end-show-confirm-modal.component.html',
  styleUrl: './end-show-confirm-modal.component.css',
})
export class EndShowConfirmModalComponent {
  @Input() showModal: boolean = false;
  @Input() showEndModal: boolean = false;
  @Input() quizId!: string | null;
  @Input() participantId!: string | null;
  

  @Output() close = new EventEmitter<void>();

  constructor(
    private _router: Router,
    private _gameService: GameService,
    private _soundService: SoundService
  ) {}

  closeModal() {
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
  
  ngOnInit(): void {
 
    
  }

  handleYesClick(): void {
    this.close.emit();
  }

  handleNoClick(): void {
    this.showModal = false;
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
 

}
