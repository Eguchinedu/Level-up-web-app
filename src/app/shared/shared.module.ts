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
  ],
})
export class SharedModule {}
