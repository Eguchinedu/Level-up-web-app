import { Component, effect, ElementRef, ViewChild } from '@angular/core';
import { QuestionList } from '../../../core/interfaces/questionList';
import { animate } from 'motion';
import { Router } from '@angular/router';

@Component({
  selector: 'app-questions',
  templateUrl: './questions.component.html',
  styleUrl: './questions.component.css',
})
export class QuestionsComponent {
  questionList: QuestionList[] = [
    {
      id: '1',
      question: 'Who is the president of the united states?',
      answers: ['Trump', 'Donald Trump', 'President Trump'],
      isCorrect: false,
      isAnswered: false,
    },
    {
      id: '2',
      question: 'Who is the president of the Nigeria?',
      answers: ['Tinubu', 'President Bola ahmed', 'B.A.T'],
      isCorrect: false,
      isAnswered: false,
    },
    {
      id: '3',
      question: 'What is the largest mammal?',
      answers: ['Whale'],
      isCorrect: false,
      isAnswered: false,
    },
    {
      id: '4',
      question: 'What country is known as the country of love',
      answers: ['Paris'],
      isCorrect: false,
      isAnswered: false,
    },
    {
      id: '5',
      question: 'What is the capital of Nigeria?',
      answers: ['Abuja', 'Abj'],
      isCorrect: false,
      isAnswered: false,
    },
  ];

  currentIndex: number = 0;
  revealAnswer: boolean = false;
  showSuccessModal: boolean = false;
  showFailModal: boolean = false;
  isDisabled: boolean = true;
  constructor(private _router: Router) {}

  @ViewChild('count', { static: false }) count!: ElementRef;

  reveal() {
    if (this.revealAnswer) {
      this.nextQuestion();
    } else {
      this.revealAnswer = true;
    }
  }

  nextQuestion() {
    this.revealAnswer = false;

    setTimeout(() => {
      if (this.currentIndex !== this.questionList.length - 1) {
        this.currentIndex++;
        this.animateTimer();
      } else {
        this._router.navigate(['/host/quiz-summary']);
      }
    }, 700);
  }

  ngAfterViewInit(): void {
    this.animateTimer();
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
    this.showSuccessModal = true;
  }
  wrongAnswer() {
    this.showFailModal = true;
  }

  getQuestionClass(question: QuestionList, index: number) {
    if (question.isCorrect === true) {
      return `bg-[#7DA08B] text-[#326947]`;
    } else if (this.currentIndex === index) {
      return `bg-primary003 scale-125`;
    } else if (question.isCorrect === false && question.isAnswered === true) {
      return `bg-[#A88282] text-[#761A1A]`;
    }
    return `bg-[#D9D9D9] text-[#ACACAC]`;
  }

  closeSuccessModal() {
    this.showSuccessModal = false;
  }
  closeFailModal() {
    this.showFailModal = false;
  }
}
