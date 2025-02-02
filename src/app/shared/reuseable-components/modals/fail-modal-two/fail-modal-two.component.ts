import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { animate } from 'motion';

@Component({
  selector: 'app-fail-modal-two',
  templateUrl: './fail-modal-two.component.html',
  styleUrl: './fail-modal-two.component.css',
})
export class FailModalTwoComponent {
  @Input() showModal: boolean = false;
  @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }

  @ViewChild('card', { static: false }) card!: ElementRef;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['showModal'] && changes['showModal'].currentValue) {
      this.animateCard();
    }
  }

  animateCard() {
    animate(
      this.card.nativeElement,
      {
        opacity: [0, 1],
        y: ['20%', '0%'],
      },
      { duration: 0.3 }
    );
  }
}
