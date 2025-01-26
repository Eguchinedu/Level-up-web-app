import {
  Component,
  ElementRef,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { Router } from '@angular/router';
import { animate, hover, stagger } from 'motion';

@Component({
  selector: 'app-quiz-summary',
  templateUrl: './quiz-summary.component.html',
  styleUrl: './quiz-summary.component.css',
})
export class QuizSummaryComponent {
  quizSummary: string[] = ['correct', 'wrong', 'correct', 'correct', 'correct'];

  constructor(private _router: Router) {}

  @ViewChildren('summaryCard') summaryCards!: QueryList<ElementRef>;

  getClass(text: string) {
    if (text === 'correct') {
      return `bg-buttonGd001`;
    }

    return `bg-buttonGd005`;
  }

  ngAfterViewInit() {
    setTimeout(() => this.animateSummaryCards(), 0);
  }

  animateSummaryCards() {
    const elements = this.summaryCards.toArray().map((el) => el.nativeElement);

    if (!elements || elements.length === 0) {
      console.warn('No valid elements to animate.');
      return;
    }

    animate(
      elements,
      { opacity: [0, 1], y: [40, 0] },
      {
        duration: 0.5,
        delay: stagger(0.2),
        ease: 'easeInOut',
      }
    );
    hover(elements, (element) => {
      const animation = animate(element, { scale: 1.1 }, );

      return () => animate(element, { scale: 1 }, );
    });
  }

  navigateToGameSummary(){
    this._router.navigate(['/host/game-summary'])
  }
}
