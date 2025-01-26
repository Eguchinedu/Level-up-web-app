import { Component } from '@angular/core';
import { Router } from '@angular/router';
import confetti from 'canvas-confetti';

@Component({
  selector: 'app-game-summary',
  templateUrl: './game-summary.component.html',
  styleUrl: './game-summary.component.css',
})
export class GameSummaryComponent {
  constructor(private _router: Router) {}

  endGame() {
    this._router.navigate(['/host/pick-player']);
  }

  ngOnInit(): void {
    this.launchConfetti();
  }

  launchConfetti(): void {
    const duration = 7 * 1000;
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
