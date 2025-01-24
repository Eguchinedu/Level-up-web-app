import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PlayerRoutingModule } from './player-routing.module';
import { PlayerComponent } from './player.component';
import { PlayerJoinComponent } from './player-join/player-join.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [PlayerComponent, PlayerJoinComponent],
  imports: [CommonModule, PlayerRoutingModule, SharedModule],
})
export class PlayerModule {}
