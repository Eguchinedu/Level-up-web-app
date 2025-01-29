import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { animate, stagger } from 'motion';

@Component({
  selector: 'app-box-loader',
  templateUrl: './box-loader.component.html',
  styleUrl: './box-loader.component.css',
})
export class BoxLoaderComponent {
  @ViewChildren('boxloaderItem') boxloaderItem!: QueryList<ElementRef>;

  ngAfterViewInit() {
    this.animateBoxLoader();
  }

  animateBoxLoader() {
    const elements = this.boxloaderItem.toArray().map((el) => el.nativeElement);

    if (!elements || elements.length === 0) {
      console.warn('No valid elements to animate.');
      return;
    }

    animate(
      elements,
      { opacity: [0, 1], y: [60, 0] },
      {
        duration: 0.9,
        delay: stagger(0.1),
        repeat: Infinity,
      }
    );
  }
}
