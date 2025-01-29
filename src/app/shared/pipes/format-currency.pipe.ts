import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatCurrency',
})
export class FormatCurrencyPipe implements PipeTransform {
  transform(value: number): string {
    if (isNaN(value)) {
      return 'Invalid amount';
    }
    return `₦${value.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
  }
}
