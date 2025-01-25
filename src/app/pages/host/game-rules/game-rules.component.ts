import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-game-rules',
  templateUrl: './game-rules.component.html',
  styleUrl: './game-rules.component.css',
})
export class GameRulesComponent {
  constructor(private _router: Router) {}

  nextPage() {
    this._router.navigate(['/host/questions']);
  }
}
