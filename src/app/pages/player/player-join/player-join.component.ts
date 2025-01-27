import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { animate } from 'motion';

@Component({
  selector: 'app-player-join',
  templateUrl: './player-join.component.html',
  styleUrl: './player-join.component.css',
})
export class PlayerJoinComponent {
  todayDate: Date = new Date();
  joinForm!: FormGroup;
  isSubmitted: boolean = false;
  isGameToday: boolean = true;

  constructor(private fb: FormBuilder, private _router: Router) {
    this.joinForm = this.fb.group({
      handle: ['', [Validators.required]],
    });
  }

  @ViewChild('noshow', { static: false }) noshow!: ElementRef;

  ngOnInit(): void {
    // this.isGameToday = false;
  }

  ngAfterViewInit() {
    this.animateNoShow();
  }

  animateNoShow() {
    if (!this.noshow?.nativeElement) {
      return;
    }
    animate(
      this.noshow.nativeElement,
      {
        opacity: [0, 1],
        y: ['20%', '0%'],
      },
      { duration: 0.8 }
    );
  }

  submitForm() {
    this.isSubmitted = true;
    console.log(this.joinForm.getRawValue());
  }
}
