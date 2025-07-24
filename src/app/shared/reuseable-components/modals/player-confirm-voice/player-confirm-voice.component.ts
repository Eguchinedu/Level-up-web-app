import { Component, ElementRef, EventEmitter, Input, Output, SimpleChanges, ViewChild } from '@angular/core';
import { animate } from 'motion';

@Component({
  selector: 'app-player-confirm-voice',
  templateUrl: './player-confirm-voice.component.html',
  styleUrl: './player-confirm-voice.component.css',
}) 
export class PlayerConfirmVoiceComponent {
  @Input() showModal: boolean = false;
  @Output() close = new EventEmitter<void>();
  isChecked: boolean = false;

  handleCheckBoxChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.isChecked = target.checked;
  }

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
