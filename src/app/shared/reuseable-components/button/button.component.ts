import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrl: './button.component.css',
})
export class ButtonComponent {
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() label: string = '';
  @Input() className: string = '';
  @Input() isDisabled: boolean = false;
  @Input() variant:
    | 'primary'
    | 'primaryTwo' = 'primary';
  @Input() loading: boolean = false;

  @Output() onClick = new EventEmitter<void>(); // Click event emitter

  get buttonClass(): string {
    const baseClass = 'border-[6px] p-2 md:py-4 md:px-4 rounded-xl text-white text-outline font-bold';
    const variants = {
      primary: ' bg-buttonGd001 border-[#114848]',
      primaryTwo: 'bg-logo005 border-logo002',
    };

    return `${baseClass} ${variants[this.variant]}`;
  }
}
