import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PlayerComponent } from './player.component';
import { PlayerJoinComponent } from './player-join/player-join.component';

const routes: Routes = [
  {
    path: '',
    component: PlayerComponent,
    children: [
      { path: 'join-quiz/:episodeId', component: PlayerJoinComponent },
     
      { path: '', redirectTo: 'join-quiz', pathMatch: 'full' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PlayerRoutingModule { }
