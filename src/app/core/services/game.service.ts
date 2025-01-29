import { HttpClient } from '@angular/common/http';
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
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  constructor(private http: HttpClient) {}

  generateUrl(): Observable<IGenerateUrlRes> {
    return this.http.post<IGenerateUrlRes>(
      environment.baseUrl + APIConstant.GENERATE_URL,
      {}
    );
  }

  addParticipants(data: IAddParticipant): Observable<IAddParticipantRes> {
    return this.http.post<IAddParticipantRes>(
      environment.baseUrl + APIConstant.PARTICIPANT.ADD,
      data
    );
  }

  getParticipants(episodeId: string): Observable<IGetParticipantsRes> {
    return this.http.get<IGetParticipantsRes>(
      environment.baseUrl + `${APIConstant.PARTICIPANT.PICK}${episodeId}`
    );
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
    return this.http.post<IGetPrizeRes>(
      environment.baseUrl + `${APIConstant.PRIZE.GET_PRIZE}`,
      {
        episodeId,
        participantId,
        quizId,
      }
    );
  }

  pickPrize(data: IPickPrize): Observable<IPickPrizeRes> {
    return this.http.post<IPickPrizeRes>(
      environment.baseUrl + APIConstant.PRIZE.PICK_PRIZE,
      data
    );
  }

  calcTotalPrize({
    episodeId,
    participantId,
  }: {
    episodeId: string;
    participantId: string;
  }): Observable<ICalcTotalPrizeRes> {
    return this.http.get<ICalcTotalPrizeRes>(
      environment.baseUrl +
        `${APIConstant.PRIZE.CALCULATE_TOTAL_PRIZE}?episodeId=${episodeId}&participantId=${participantId}`
    );
  }

  getQuestions(data: IGetQuestions): Observable<IGetQuestionsRes> {
    return this.http.post<IGetQuestionsRes>(
      environment.baseUrl + APIConstant.QUESTION.GET_QUESTIONS,
      data
    );
  }

  submitAnswers(data: ISubmitQuestions): Observable<ISubmitQuestionsRes> {
    return this.http.post<ISubmitQuestionsRes>(
      environment.baseUrl + APIConstant.QUESTION.SUBMIT_ANSWERS,
      data
    );
  }

  getQuestionPrizes({
    episodeId,
    participantId,
  }: {
    episodeId: string;
    participantId: string;
  }): Observable<IQuestionPrizeSelectRes> {
    return this.http.get<IQuestionPrizeSelectRes>(
      environment.baseUrl +
        `${APIConstant.QUESTION.GET_PRIZES}?episodeId=${episodeId}&participantId=${participantId}`
    );
  }
}
