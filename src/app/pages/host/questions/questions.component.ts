import {
  ChangeDetectorRef,
  Component,
  effect,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { QuestionList } from '../../../core/interfaces/questionList';
import { animate } from 'motion';
import { Router } from '@angular/router';
import { StorageService } from '../../../core/services/storage.service';
import { GameService } from '../../../core/services/game.service';
import {
  IQuestions,
  ISubmit,
  ISubmitQuestions,
} from '../../../core/interfaces/game';

@Component({
  selector: 'app-questions',
  templateUrl: './questions.component.html',
  styleUrl: './questions.component.css',
})
export class QuestionsComponent {
  questionList!: IQuestions[];
  answers: ISubmit[] = [];
  currentIndex: number = 0;
  revealAnswer: boolean = false;
  showSuccessModal: boolean = false;
  showSuccessModalTwo: boolean = false;
  showSuccessModalThree: boolean = false;
  showFailModal: boolean = false;
  showFailModalTwo: boolean = false;
  isDisabled: boolean = true;
  isLoading: boolean = false;
  errorMsg!: string;
  episodeId!: string | null;
  participantId!: string | null;
  LoaderText!: string;

  constructor(
    private _router: Router,
    private _storageService: StorageService,
    private _gameService: GameService,
    private cdr: ChangeDetectorRef
  ) {}

  @ViewChild('count', { static: false }) count!: ElementRef;

  ngOnInit(): void {
    this.episodeId = this._storageService.getHostEpisodeId();
    this.participantId = this._storageService.getParticipantId();

    if (this.episodeId && this.participantId) {
      this.getQuestions();
    } else {
      this._router.navigate(['/host/welcome']);
    }

    // const savedData = localStorage.getItem('quizState');
    // if (savedData) {
    //   const { savedIndex, savedAnswers } = JSON.parse(savedData);
    //   this.currentIndex = savedIndex || 0;
    //   this.answers = [...(savedAnswers || [])];

    //   this.cdr.detectChanges();
    // }
  }

  getQuestions() {
    this.isLoading = true;
    this.LoaderText = 'Getting Questions...';
    this._gameService
      .getQuestions({
        episodeId: this.episodeId!,
        participantId: this.participantId!,
      })
      .subscribe({
        next: (response) => {
          console.log(response);
          if (response.success === true) {
            this.questionList = response.data.questions || [];
            this.animateTimer();
            this.isLoading = false;
            this.LoaderText = '';
          } else {
            this.errorMsg = response.errorReason;
            this.isLoading = false;
            this.LoaderText = '';
          }
        },
        error: (err: Error) => {
          this.isLoading = false;
          this.errorMsg = 'Failed to fetch questions. Please try again later.';
          this.LoaderText = '';
        },
      });
  }

  reveal() {
    if (this.revealAnswer) {
      this.nextQuestion();
    } else {
      this.revealAnswer = true;
    }
  }

  updateAnswer(quizId: string, responseStatus: 1 | 2 | 3) {
    const existingAnswer = this.answers.find((ans) => ans.quizId === quizId);

    if (existingAnswer) {
      existingAnswer.responseStatus = responseStatus;
    } else {
      this.answers.push({ quizId, responseStatus });
    }
  }

  nextQuestion() {
    this.revealAnswer = false;

    setTimeout(() => {
      if (this.currentIndex !== this.questionList.length - 1) {
        this.currentIndex++;

        console.log(this.answers);
        this.animateTimer();
      } else {
        this.submitAnswers();
      }
    }, 700);
  }

  // saveState() {
  //   const quizState = {
  //     savedIndex: this.currentIndex,
  //     savedAnswers: this.answers,
  //   };
  //   localStorage.setItem('quizState', JSON.stringify(quizState));
  // }

  submitAnswers() {
    this.isLoading = true;
    this.LoaderText = 'Submitting Answers...';
    const data: ISubmitQuestions = {
      episodeId: this.episodeId!,
      participantId: this.participantId!,
      answers: this.answers,
    };

    console.log(data);
    this._gameService.submitAnswers(data).subscribe({
      next: (response) => {
        console.log(response);
        if (response.success) {
          this.isLoading = false;
          this.LoaderText = '';
          this._router.navigate(['/host/quiz-summary']);
        } else {
          this.errorMsg = response.errorReason;
          this.isLoading = false;
          this.LoaderText = '';
        }
      },
      error: (err: Error) => {
        this.errorMsg = 'Failed to submit answers. Please try again later.';
        this.isLoading = false;
        this.LoaderText = '';
      },
    });
  }

  animateTimer() {
    let current = 9;
    const duration = 1000;
    this.isDisabled = true;

    const interval = setInterval(() => {
      if (current < 0) {
        clearInterval(interval);
        this.isDisabled = false;
        return;
      }

      this.updateCountdown(current);
      current--;
    }, duration);
  }

  updateCountdown(value: number) {
    const element = this.count.nativeElement;
    animate(
      element,
      {
        transform: ['translateY(-100%)', 'translateY(0)'],
      },
      {
        duration: 0.3,
        ease: 'easeInOut',
        onComplete: () => {
          element.textContent = value.toString();
          element.style.transform = 'translateY(0)';
        },
      }
    );
  }
  correctAnswer() {
    this.showSuccessModal = false;
    this.showSuccessModalTwo = false;
    this.showSuccessModalThree = false;

    const currentQuestion = this.questionList[this.currentIndex];
    // currentQuestion.responseStatus = 2;

    this.updateAnswer(currentQuestion.quizId, 2);
    const randomModal = Math.floor(Math.random() * 3);

    if (randomModal === 0) {
      this.showSuccessModal = true;
    } else if (randomModal === 1) {
      this.showSuccessModalTwo = true;
    } else {
      this.showSuccessModalThree = true;
    }
    // this.saveState();
  }

  wrongAnswer() {
    this.showFailModal = false;
    this.showFailModalTwo = false;
    const currentQuestion = this.questionList[this.currentIndex];
    // currentQuestion.responseStatus = 3;

    this.updateAnswer(currentQuestion.quizId, 3);

    const randomModal = Math.floor(Math.random() * 2);

    if (randomModal === 0) {
      this.showFailModal = true;
    } else {
       this.showFailModalTwo = true;
    }
    // this.saveState();
  }

  getButtonLabel() {
    if (this.currentIndex === this.questionList.length - 1) {
      return this.revealAnswer ? 'Finish' : 'Reveal Answer';
    }
    return this.revealAnswer ? 'Next' : 'Reveal Answer';
  }

  getQuestionClass(question: IQuestions, index: number) {
    const answer = this.answers.find((ans) => ans.quizId === question.quizId);
    if (answer) {
      if (answer.responseStatus === 2) {
        return `bg-[#7DA08B] text-[#326947]`;
      } else if (answer.responseStatus === 3) {
        return `bg-[#A88282] text-[#761A1A]`;
      }
    }

    if (this.currentIndex === index) {
      return `bg-primary003 scale-125`;
    }

    return `bg-[#D9D9D9] text-[#ACACAC]`;
  }

  closeSuccessModal() {
    this.showSuccessModal = false;
    this.showSuccessModalTwo = false;
    this.showSuccessModalThree = false;
  }
  closeFailModal() {
    this.showFailModal = false;
    this.showFailModalTwo = false;
  }
}
