import { Component, ElementRef, ViewChild } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { Router } from '@angular/router';
import { animate } from 'motion';
import { StorageService } from '../../../core/services/storage.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-page-not-found',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './page-not-found.component.html',
  styleUrl: './page-not-found.component.css',
})
export class PageNotFoundComponent {
  role!: string | null;
  playerEpisodeId!: string | null;
  constructor(
    private _router: Router,
    private _storageService: StorageService,
    private _location : Location
  ) {}

  @ViewChild('notfound', { static: false }) notfound!: ElementRef;

  ngOnInit(): void {
    this.role = this._storageService.getPlayerRole();
    this.playerEpisodeId = this._storageService.getPlayerEpisodeId() || '1';
  }

  ngAfterViewInit() {
    this.animateNoShow();
  }

  animateNoShow() {
    if (!this.notfound?.nativeElement) {
      return;
    }
    animate(
      this.notfound.nativeElement,
      {
        opacity: [0, 1],
        y: ['20%', '0%'],
      },
      { duration: 0.5 }
    );
  }

  goBack() {
  this._location.back();
  }
}
