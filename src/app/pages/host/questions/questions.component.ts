import { Component, effect } from '@angular/core';
import { QuestionList } from '../../../core/interfaces/questionList';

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
      this.currentIndex++;
    }, 700);
  }

  correctAnswer(){
    this.showSuccessModal = true
  }
  wrongAnswer(){
    this.showFailModal = true
  }

  getQuestionClass(question: QuestionList, index: number) {
    if (question.isCorrect === true) {
      return `bg-green-100`;
    } else if (this.currentIndex === index) {
      return `bg-blue-100 scale-110`;
    } else if (question.isCorrect === false && question.isAnswered === true) {
      return `bg-red-100`;
    }
    return `bg-gray-100`;
  }

  closeSuccessModal() {
    this.showSuccessModal = false;
  }
  closeFailModal() {
    this.showFailModal = false;
  }
}
