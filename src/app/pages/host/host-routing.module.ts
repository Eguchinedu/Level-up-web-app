import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HostComponent } from './host.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { UserSelectComponent } from './user-select/user-select.component';
import { GameRulesComponent } from './game-rules/game-rules.component';
import { QuestionsComponent } from './questions/questions.component';
import { QuizSummaryComponent } from './quiz-summary/quiz-summary.component';
import { BoxSelectionComponent } from './box-selection/box-selection.component';
import { GameSummaryComponent } from './game-summary/game-summary.component';
import { gameGuard } from '../../core/guards/game.guard';
import { episodeGuard } from '../../core/guards/episode.guard';

const routes: Routes = [
  {
    path: '',
    component: HostComponent,
    children: [
      { path: 'welcome', component: WelcomeComponent },
      {
        path: 'pick-player',
        component: UserSelectComponent,
        canActivate: [episodeGuard],
      },
      {
        path: 'game-rules',
        component: GameRulesComponent,
        canActivate: [gameGuard],
      },
      {
        path: 'questions',
        component: QuestionsComponent,
        canActivate: [gameGuard],
      },

      {
        path: 'quiz-summary',
        component: QuizSummaryComponent,
        canActivate: [gameGuard],
      },
      {
        path: 'prize-selection/:quizId',
        component: BoxSelectionComponent,
        canActivate: [gameGuard],
      },
      {
        path: 'game-summary',
        component: GameSummaryComponent,
        canActivate: [gameGuard],
      },
      { path: '', redirectTo: 'welcome', pathMatch: 'full' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HostRoutingModule {}
