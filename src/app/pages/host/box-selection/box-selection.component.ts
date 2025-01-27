import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { animate, hover, stagger } from 'motion';

@Component({
  selector: 'app-box-selection',
  templateUrl: './box-selection.component.html',
  styleUrl: './box-selection.component.css',
})
export class BoxSelectionComponent {
  boxes = Array.from({ length: 100 }, (_, i) => i + 1);

  @ViewChildren('prizebox') prizebox!: QueryList<ElementRef>;
  showPrizeModal: boolean = false;
  currentBox: number = 0;

  ngOnInit(): void {}

  ngAfterViewInit() {
    setTimeout(() => this.animateSummaryCards(), 0);
  }

  animateSummaryCards() {
    const elements = this.prizebox.toArray().map((el) => el.nativeElement);

    if (!elements || elements.length === 0) {
      console.warn('No valid elements to animate.');
      return;
    }

    animate(
      elements,
      { opacity: [0, 1], y: [40, 0] },
      {
        duration: 0.4,
        delay: stagger(0.05),
        ease: 'easeInOut',
      }
    );
    hover(elements, (element) => {
      const animation = animate(element, { scale: 1.2 });

      return () => animate(element, { scale: 1 });
    });
  }

  openBox(box: number) {
    this.currentBox = box;
    this.showPrizeModal = true;
  }

  closePrizeModal() {
    this.showPrizeModal = false;
  }
}
