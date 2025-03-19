import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  IAddParticipant,
  IAddParticipantRes,
  ICalcTotalPrizeRes,
  IGenerateUrlRes,
  IGetParticipantsRes,
  IGetPrizeRes,
  IGetQuestions,
  IGetQuestionsRes,
  IPickPrize,
  IPickPrizeRes,
  IQuestionPrizeSelectRes,
  ISubmitQuestions,
  ISubmitQuestionsRes,
} from '../interfaces/game';
import { environment } from '../../../environments/environment.development';
import { APIConstant } from '../constants/APIConstants';
import { catchError, Observable, throwError } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  constructor(private http: HttpClient, private _router: Router) {}

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Something went wrong. Please try again later.';

    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else if (error.status === 0) {
       errorMessage =
         'No response from the server. Please check your connection or try again later.';
      localStorage.setItem('lastUrl', this._router.url);

      this._router.navigate(['/error'], {
        queryParams: { message: errorMessage },
      });
    } else {
      errorMessage = `Error ${error.status}: ${error.message}`;
    }

    return throwError(() => new Error(errorMessage));
  }

  generateUrl(): Observable<IGenerateUrlRes> {
    return this.http
      .post<IGenerateUrlRes>(environment.baseUrl + APIConstant.GENERATE_URL, {})
      .pipe(catchError((error) => this.handleError(error)));
  }

  addParticipants(data: IAddParticipant): Observable<IAddParticipantRes> {
    return this.http
      .post<IAddParticipantRes>(
        environment.baseUrl + APIConstant.PARTICIPANT.ADD,
        data
      )
      .pipe(catchError((error) => this.handleError(error)));
  }

  getParticipants(episodeId: string): Observable<IGetParticipantsRes> {
    return this.http
      .get<IGetParticipantsRes>(
        environment.baseUrl + `${APIConstant.PARTICIPANT.PICK}?episodeId=${episodeId}`
      )
      .pipe(catchError((error) => this.handleError(error)));
  }

  getPrizes({
    episodeId,
    participantId,
    quizId,
  }: {
    episodeId: string;
    participantId: string;
    quizId: string;
  }): Observable<IGetPrizeRes> {
    return this.http
      .post<IGetPrizeRes>(
        environment.baseUrl + `${APIConstant.PRIZE.GET_PRIZE}`,
        {
          episodeId,
          participantId,
          quizId,
        }
      )
      .pipe(catchError((error) => this.handleError(error)));
  }

  pickPrize(data: IPickPrize): Observable<IPickPrizeRes> {
    return this.http
      .post<IPickPrizeRes>(
        environment.baseUrl + APIConstant.PRIZE.PICK_PRIZE,
        data
      )
      .pipe(catchError((error) => this.handleError(error)));
  }

  calcTotalPrize({
    episodeId,
    participantId,
  }: {
    episodeId: string;
    participantId: string;
  }): Observable<ICalcTotalPrizeRes> {
    return this.http
      .get<ICalcTotalPrizeRes>(
        environment.baseUrl +
          `${APIConstant.PRIZE.CALCULATE_TOTAL_PRIZE}?episodeId=${episodeId}&participantId=${participantId}`
      )
      .pipe(catchError((error) => this.handleError(error)));
  }

  getQuestions(data: IGetQuestions): Observable<IGetQuestionsRes> {
    return this.http
      .post<IGetQuestionsRes>(
        environment.baseUrl + APIConstant.QUESTION.GET_QUESTIONS,
        data
      )
      .pipe(catchError((error) => this.handleError(error)));
  }

  submitAnswers(data: ISubmitQuestions): Observable<ISubmitQuestionsRes> {
    return this.http
      .post<ISubmitQuestionsRes>(
        environment.baseUrl + APIConstant.QUESTION.SUBMIT_ANSWERS,
        data
      )
      .pipe(catchError((error) => this.handleError(error)));
  }

  getQuestionPrizes({
    episodeId,
    participantId,
  }: {
    episodeId: string;
    participantId: string;
  }): Observable<IQuestionPrizeSelectRes> {
    return this.http
      .get<IQuestionPrizeSelectRes>(
        environment.baseUrl +
          `${APIConstant.QUESTION.GET_PRIZES}?episodeId=${episodeId}&participantId=${participantId}`
      )
      .pipe(catchError((error) => this.handleError(error)));
  }
}
