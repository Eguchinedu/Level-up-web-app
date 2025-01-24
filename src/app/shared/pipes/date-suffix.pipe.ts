import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateSuffix',
})
export class DateSuffixPipe implements PipeTransform {
  transform(value: Date): string {
    if (!value) return '';

    const day = value.getDate();
    const month = value.toLocaleString('default', { month: 'long' });
    const year = value.getFullYear();

    const suffix = this.getDaySuffix(day);

    return `${day}${suffix} ${month}, ${year}`;
  }

  private getDaySuffix(day: number): string {
    if (day > 3 && day < 21) return 'th'; 
    switch (day % 10) {
      case 1:
        return 'st';
      case 2:
        return 'nd';
      case 3:
        return 'rd';
      default:
        return 'th';
    }
  }
}
