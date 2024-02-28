import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'maskCardNumber',
  standalone: true
})
export class MaskCardNumberPipe implements PipeTransform {
  transform(cardNumber: string): string {
    if (!cardNumber) {
      return '';
    }
    let visiblePart = cardNumber.slice(-4);
    return `${'*'.repeat(12)}${visiblePart}`;
  }
}
