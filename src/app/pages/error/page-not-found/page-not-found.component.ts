import { Component, ElementRef, ViewChild } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { Router } from '@angular/router';
import { animate } from 'motion';

@Component({
  selector: 'app-page-not-found',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './page-not-found.component.html',
  styleUrl: './page-not-found.component.css',
})
export class PageNotFoundComponent {
  constructor(private _router: Router) {}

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
    this._router.navigate(['/host/welcome']);
  }
}
