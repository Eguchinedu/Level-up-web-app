import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HostRoutingModule } from './host-routing.module';
import { HostComponent } from './host.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { UserSelectComponent } from './user-select/user-select.component';
import { GameRulesComponent } from './game-rules/game-rules.component';
import { QuestionsComponent } from './questions/questions.component';
import { QuizSummaryComponent } from './quiz-summary/quiz-summary.component';
import { BoxSelectionComponent } from './box-selection/box-selection.component';
import { GameSummaryComponent } from './game-summary/game-summary.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    HostComponent,
    WelcomeComponent,
    UserSelectComponent,
    GameRulesComponent,
    QuestionsComponent,
    QuizSummaryComponent,
    BoxSelectionComponent,
    GameSummaryComponent
  ],
  imports: [
    CommonModule,
    HostRoutingModule,
    SharedModule
  ]
})
export class HostModule { }
