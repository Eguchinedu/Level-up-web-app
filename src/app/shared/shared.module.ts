import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DateSuffixPipe } from './pipes/date-suffix.pipe';
import { ButtonComponent } from './reuseable-components/button/button.component';
import { WrapperComponent } from './reuseable-components/wrapper/wrapper.component';
import { CorrectModalComponent } from './reuseable-components/modals/correct-modal/correct-modal.component';
import { FailModalComponent } from './reuseable-components/modals/fail-modal/fail-modal.component';
import { PrizeModalComponent } from './reuseable-components/modals/prize-modal/prize-modal.component';
import { BoxLoaderComponent } from './reuseable-components/loaders/box-loader/box-loader.component';
import { FormatCurrencyPipe } from './pipes/format-currency.pipe';
import { CorrectModalTwoComponent } from './reuseable-components/modals/correct-modal-two/correct-modal-two.component';
import { CorrectModalThreeComponent } from './reuseable-components/modals/correct-modal-three/correct-modal-three.component';
import { FailModalTwoComponent } from './reuseable-components/modals/fail-modal-two/fail-modal-two.component';
import { MusicButtonComponent } from './reuseable-components/music-button/music-button.component';
import { PlayerConfirmVoiceComponent } from './reuseable-components/modals/player-confirm-voice/player-confirm-voice.component';
import { EndShowConfirmModalComponent } from './reuseable-components/modals/end-show-confirm-modal/end-show-confirm-modal.component';
import { EndShowModalComponent } from './reuseable-components/modals/end-show-modal/end-show-modal.component';



@NgModule({
  declarations: [
    DateSuffixPipe,
    ButtonComponent,
    WrapperComponent,
    CorrectModalComponent,
    FailModalComponent,
    PrizeModalComponent,
    BoxLoaderComponent,
    FormatCurrencyPipe,
    CorrectModalTwoComponent,
    CorrectModalThreeComponent,
    FailModalTwoComponent,
    MusicButtonComponent,
    PlayerConfirmVoiceComponent,
    EndShowConfirmModalComponent,
    EndShowModalComponent,
  ],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    DateSuffixPipe,
    ButtonComponent,
    WrapperComponent,
    CorrectModalComponent,
    FailModalComponent,
    PrizeModalComponent,
    BoxLoaderComponent,
    FormatCurrencyPipe,
    CorrectModalTwoComponent,
    CorrectModalThreeComponent,
    FailModalTwoComponent,
    PlayerConfirmVoiceComponent,
    EndShowConfirmModalComponent,
    EndShowModalComponent,
  ],
})
export class SharedModule {}
