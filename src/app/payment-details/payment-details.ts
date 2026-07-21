import { Component } from '@angular/core';
import { PaymentDetailForm } from './payment-detail-form/payment-detail-form';


@Component({
  selector: 'app-payment-details',
  imports: [PaymentDetailForm],
  standalone: true,
  templateUrl: './payment-details.html',
  styles: ``,
})
export class PaymentDetails {}
