import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { animate } from 'motion';
import confetti from 'canvas-confetti';

@Component({
  selector: 'app-end-show-modal',
  templateUrl: './end-show-modal.component.html',
  styleUrl: './end-show-modal.component.css',
})
export class EndShowModalComponent {
  @Input() showModal: boolean = false;
  @Output() close = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();
  isChecked: boolean = false;
  private confettiStop = false;
  countdown: number = 20;
  private countdownInterval: any;
  handleCheckBoxChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.isChecked = target.checked;
  }

  closeModal() {
    this.close.emit();
  }

  @ViewChild('card', { static: false }) card!: ElementRef;
  @ViewChild('logo', { static: false }) logo!: ElementRef;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['showModal'] && changes['showModal'].currentValue) {
      this.animateCard();
      this.launchConfetti();
      this.animateLogo();
      this.startCountdown(); // Start the countdown when modal is shown
    } else if (changes['showModal'] && !changes['showModal'].currentValue) {
      // If modal is hidden, stop confetti and clear countdown
      this.confettiStop = true;
      if (this.countdownInterval) {
        clearInterval(this.countdownInterval);
      }
      this.countdown = 20; // Reset countdown for next time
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

  animateLogo() {
    if (!this.logo?.nativeElement) return;
    animate(
      this.logo.nativeElement,
      {
        scale: [1, 1.2, 1],
      },
      { duration: 2, repeat: Infinity }
    );
  }

  launchConfetti(): void {
    this.confettiStop = false;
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

  startCountdown(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }

    this.countdown = 20;
    this.countdownInterval = setInterval(() => {
      this.countdown--;
      if (this.countdown <= 0) {
        clearInterval(this.countdownInterval); // Stop the countdown
        this.confettiStop = true; // Stop the confetti
        this.redirectToHomeOrLogout(); // Perform redirection or logout
      }
    }, 1000);
  }

  redirectToHomeOrLogout(): void {
    this.logout.emit();
  }

  ngOnDestroy(): void {
    this.confettiStop = true;
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
  }
}
