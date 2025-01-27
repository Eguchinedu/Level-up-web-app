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

@Component({
  selector: 'app-prize-modal',
  templateUrl: './prize-modal.component.html',
  styleUrl: './prize-modal.component.css',
})
export class PrizeModalComponent {
  @Input() showModal: boolean = false;
  @Input() boxNumber!: number;
  @Output() close = new EventEmitter<void>();
  isFlipped: boolean = false;

  constructor(private _router: Router) {}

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
    this.isFlipped = true;

    setTimeout(() => {
      this.launchConfetti();
    }, 1000);
  }

  handleNoClick(): void {
    this.isFlipped = false;

    this.close.emit();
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
}
