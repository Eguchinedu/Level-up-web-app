import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SoundService } from '../../../core/services/sound.service';

@Component({
  selector: 'app-game-rules',
  templateUrl: './game-rules.component.html',
  styleUrl: './game-rules.component.css',
})
export class GameRulesComponent {
  constructor(private _router: Router, private _soundService : SoundService) {}

  nextPage() {
     this._soundService.stopEffect(); 
     this._router.navigate(['/host/questions']);
  }
}
