import { Component } from '@angular/core';
import { StorageService } from '../../core/services/storage.service';

@Component({
  selector: 'app-player',
  templateUrl: './player.component.html',
  styleUrl: './player.component.css'
})
export class PlayerComponent {

  constructor(private _storageService : StorageService){

  }

  ngOnInit(): void {
    this._storageService.setPlayerRole('player')
    
  }

}
