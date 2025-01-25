import {
  Component,
  effect,
  ElementRef,
  ViewChild,
  AfterViewInit,
  ChangeDetectorRef,
  SimpleChanges,
} from '@angular/core';
import { animate } from 'motion';
import { BehaviorSubject } from 'rxjs';
import confetti from 'canvas-confetti';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-select',
  templateUrl: './user-select.component.html',
  styleUrls: ['./user-select.component.css'], // Note the correct property name: `styleUrls`
})
export class UserSelectComponent implements AfterViewInit {
  isDisabled: boolean = true;

  userList: any[] = [];
  userJoined: boolean = true;
  currentScreen = new BehaviorSubject<'first' | 'second' | 'third' | 'last'>(
    'first'
  );
  usernames: string[] = ['zeus', 'john', 'mykes'];

  total = 0;

  profileStack: string[] = [];
  maxProfiles = 2;

  @ViewChild('totalCount') totalCount!: ElementRef;
  @ViewChild('profilejoinone', { static: false }) profilejoinone!: ElementRef;
  @ViewChild('profilejointwo', { static: false }) profilejointwo!: ElementRef;
  @ViewChild('profilejointhree', { static: false })
  profilejointhree!: ElementRef;
  @ViewChild('spinnerselect', { static: false }) spinnerselect!: ElementRef;

  ngOnInit() {
    setTimeout(() => {
      this.currentScreen.next('second');
      this.waitForanimateUserProfiles();
    }, 4000);
  }

  ngOnChanges() {
    if (this.currentScreen.value === 'second') {
      console.log('second');
      // this.waitForanimateUserProfiles();
    }
  }

  ngAfterViewInit() {
    this.total = this.userList.length;
    // this.waitForanimateUserProfiles();
  }

  constructor(private cdr: ChangeDetectorRef, private _router: Router) {}

  onUserJoin() {
    if (this.userList.length < this.usernames.length) {
      const username = this.usernames[this.userList.length];
      this.userList.push(username);
      this.profileStack.push(username);

      this.total = this.userList.length;
      this.userJoined = true;

      // this.animateUserProfiles();
      this.animateTotalCount();
    }
  }

  waitForanimateUserProfiles(retries = 10) {
    if (
      !this.profilejoinone?.nativeElement ||
      (!this.profilejoinone && !this.profilejointwo?.nativeElement) ||
      (!this.profilejointwo && !this.profilejointhree?.nativeElement) ||
      !this.profilejointhree
    ) {
      if (retries > 0) {
        console.warn('Profile not ready, retrying...');
        setTimeout(() => this.waitForanimateUserProfiles(retries - 1), 100);
      } else {
        console.error('Profile element failed to initialize.');
      }
      return;
    }

    this.animateUserProfiles();
  }

  animateUserProfiles() {
    if (
      !this.profilejoinone?.nativeElement &&
      !this.profilejointwo?.nativeElement &&
      !this.profilejointhree?.nativeElement
    ) {
      return;
    }
    animate(
      this.profilejoinone.nativeElement,
      {
        scale: [1, 0.7],
        opacity: [0, 1, 0],
        y: ['20%', '0%', '-30%'],
      },
      { duration: 3, delay: 1 }
    );

    animate(
      this.profilejointwo.nativeElement,
      {
        scale: [1, 0.7],
        opacity: [0, 1],
        y: ['20%', '0%', '-30%'],
      },
      { duration: 3, delay: 2 }
    );

    animate(
      this.profilejointhree.nativeElement,
      {
        scale: [1.2, 1, 0.7],
        opacity: [0, 1],
        y: ['40%', '0%', '-30%'],
      },
      { duration: 3, delay: 3 }
    );

    setTimeout(() => {
      this.animateUserProfiles();
    }, 4000);
  }

  animateTotalCount() {
    if (this.totalCount) {
      const currentCount = parseInt(
        this.totalCount.nativeElement.innerText,
        10
      );
      const targetCount = this.total;

      animate(
        this.totalCount.nativeElement,
        {
          innerText: [currentCount, targetCount],
        },
        { duration: 0.5, ease: 'easeOut' }
      );
    }
  }

  spinWheel() {
    this.currentScreen.next('third');
    this.waitForSpinnerAndAnimate();
  }

  waitForSpinnerAndAnimate(retries = 10) {
    if (!this.spinnerselect || !this.spinnerselect.nativeElement) {
      if (retries > 0) {
        console.warn('Spinner not ready, retrying...');
        setTimeout(() => this.waitForSpinnerAndAnimate(retries - 1), 100);
      } else {
        console.error('Spinner element failed to initialize.');
      }
      return;
    }

    this.animateSpinningWheel();
  }

  animateSpinningWheel() {
    if (!this.spinnerselect?.nativeElement) {
      console.error('Spinner element is not available.');
      return;
    }

    animate(
      this.spinnerselect.nativeElement,
      {
        rotate: [0, 360],
      },
      {
        duration: 0.5,
        repeat: 6,
        ease: 'linear',
        onComplete: () => {
          this.currentScreen.next('last');
          this.launchConfetti();
        },
      }
    );
  }

  launchConfetti(): void {
    const duration = 5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        startVelocity: 30,
        spread: 360,
        origin: {
          x: Math.random(),
          y: Math.random() - 0.2,
        },
      });
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }

  startGame() {
    this._router.navigate(['/host/game-rules']);
  }
}
