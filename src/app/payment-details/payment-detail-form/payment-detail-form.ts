import { Component } from '@angular/core';
import { PaymentDetailService } from '../../shared/payment-detail.service';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-payment-detail-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './payment-detail-form.html',
  styles: ``,
})
export class PaymentDetailForm {
  constructor(public service: PaymentDetailService) {
    // console.log('Form service instance:', service);
  }

  onSubmit(form: NgForm) {
    this.service.postPaymentDetail().subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        console.log('Error: ', err);
      },
    });
  }
}
