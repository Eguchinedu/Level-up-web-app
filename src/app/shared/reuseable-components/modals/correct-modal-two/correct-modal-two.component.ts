import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import confetti from 'canvas-confetti';
import { animate } from 'motion';

@Component({
  selector: 'app-correct-modal-two',
  templateUrl: './correct-modal-two.component.html',
  styleUrl: './correct-modal-two.component.css',
})
export class CorrectModalTwoComponent {
  @Input() showModal: boolean = false;
  @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }

  @ViewChild('card', { static: false }) card!: ElementRef;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['showModal'] && changes['showModal'].currentValue) {
      this.launchConfetti();
      this.animateCard();
    }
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
