import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StorageService } from '../../../core/services/storage.service';
import { animate } from 'motion';
import { SharedModule } from '../../../shared/shared.module';

@Component({
  selector: 'app-error',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './error.component.html',
  styleUrl: './error.component.css',
})
export class ErrorComponent {
  role!: string | null;
  playerEpisodeId!: string | null;
  errorMessage: string = 'An unexpected error occurred.';
  lastUrl: string | null = null;
  constructor(
    private route: ActivatedRoute,
    private _router: Router,
    private _storageService: StorageService
  ) {
    this.route.queryParams.subscribe((params) => {
      if (params['message']) {
        this.errorMessage = params['message'];
      }
    });
    this.lastUrl = localStorage.getItem('lastUrl');
  }
  @ViewChild('notfound', { static: false }) notfound!: ElementRef;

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

  backToQuiz() {
    if (!this.role) return;

    if (this.role === 'host') {
      this._router.navigate(['/host/welcome']);
    }
    if (this.role === 'player') {
      this._router.navigate(['/player/join-quiz/', this.playerEpisodeId]);
    }
  }

  tryAgain() {
    if (this.lastUrl) {
      localStorage.removeItem('lastUrl'); // Clear stored URL
      this._router.navigateByUrl(this.lastUrl);
    } else {
      this.backToQuiz();
    }
  }

  ngOnInit(): void {
    this.role = this._storageService.getPlayerRole();
    this.playerEpisodeId = this._storageService.getPlayerEpisodeId() || '1';
  }
}
