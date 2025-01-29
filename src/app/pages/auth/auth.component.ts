import { Component } from '@angular/core';
import { StorageService } from '../../core/services/storage.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css',
})
export class AuthComponent {
  constructor(private _storageService: StorageService) {}


}
