import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DateSuffixPipe } from './pipes/date-suffix.pipe';
import { ButtonComponent } from './reuseable-components/button/button.component';
import { WrapperComponent } from './reuseable-components/wrapper/wrapper.component';



@NgModule({
  declarations: [DateSuffixPipe, ButtonComponent, WrapperComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    DateSuffixPipe,
    ButtonComponent,
    WrapperComponent,
  ],
})
export class SharedModule {}
