export interface IGenerateUrlRes {
  data: string;
  errorReason: string;
  success: boolean;
}

export interface IAddParticipant {
  participantId: string;
  episodeId: string;
}

export interface IAddParticipantRes {
  errorReason: string;
  success: boolean;
  data: {
    id: number;
    createdBy: string;
    createdDate: string;
    lastModifiedBy: string;
    lastModifiedDate: string;
    participantId: string;
    episodeId: string;
    firstName: string;
    lastName: string;
    email: string;
    imageUrl: string;
  };
}

export interface IGetParticipantsRes {
  episodeId: string;
  selectedParticipantId: string;
  mostRecentlyAddedParticipantId: string;
  totalParticipantsInEpisode: number;
}

export interface IGetPrize {
  id: number;
  createdBy: string;
  createdDate: string;
  lastModifiedBy: string;
  lastModifiedDate: string;
  prizeId: string;
  episodeId: string;
  prizeNumber: number;
  prizeAmount: number;
  isSelected: boolean;
}

export interface IGetPrizeRes {
  errorReason: string;
  success: boolean;
  data: {
    episodeId: string;
    participantId: string;
    quizId: string;
    selectionLeft: number;
    prizes: IGetPrize[];
  };
}

export interface IPickPrize {
  prizeId: string;
  episodeId: string;
  participantId: string;
  quizId: string;
}

export interface IPickPrizeRes {
  errorReason: string;
  success: boolean;
  data: {
    participantId: string;
    episodeId: string;
  };
}

export interface ICalcTotalPrize {
  participantId: string;
  episodeId: string;
  totalPrizeAmount: number;
}

export interface ICalcTotalPrizeRes {
  errorReason: string;
  success: boolean;
  data: ICalcTotalPrize;
}

export interface IGetQuestions {
  episodeId: string;
  participantId: string;
}

export interface IQuestions {
  quizId: string;
  question: string;
  answerA: string;
  answerB: string;
  answerC: string;
  answerD: string;
  answerE: string;
  responseStatus: 1 | 2 | 3;
  prizeAmount: number;
}

export interface IGetQuestionsRes {
  errorReason: string;
  success: boolean;
  data: {
    episodeid: string;
    participantId: string;
    questions: IQuestions[];
    totalPrizeAmount: number;
  };
}

export interface ISubmit {
  quizId: string;
  responseStatus: 1 | 2 | 3;
}

export interface ISubmitQuestions {
  episodeId: string;
  participantId: string;
  answers: ISubmit[];
}

export interface ISubmitQuestionsRes {
  errorReason: string;
  success: boolean;
  data: {
    episodeId: string;
    participantId: string;
    answers: ISubmit[];
  };
}

export interface ISelect {
  quizId: string;
  responseStatus: 1 | 2 | 3;
  prizeId: string;
  prizeAmount: number;
}

export interface IQuestionPrizeSelectRes {
  errorReason: string;
  success: boolean;
  data: ISelect[];
}
