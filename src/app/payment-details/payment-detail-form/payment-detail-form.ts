import { Component } from '@angular/core';
import { PaymentDetailService } from '../../shared/payment-detail.service';
import { FormsModule, NgForm } from '@angular/forms';
import { PaymentDetail } from '../../shared/payment-detail.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-payment-detail-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './payment-detail-form.html',
  styles: ``,
})
export class PaymentDetailForm {
  constructor(
    public service: PaymentDetailService,
    private toastr: ToastrService,
  ) {
    // console.log('Form service instance:', service);
  }

  onSubmit(form: NgForm) {
    this.service.formSubmitted = true;
    if (this.service.formData.paymentDetailId == 0) {
      this.insertRecord(form);
    }else{
      this.updateRecord(form);
    }
  }

  insertRecord(form: NgForm) {this.service.postPaymentDetail().subscribe({
    next: (res) => {
      console.log(res);
      //this.service.list.set(res as PaymentDetail[]);
      this.service.refreshList();
      form.resetForm();
      this.service.resetForm(form);
      this.toastr.success('Submitted successfully', 'Payment Detail Register');
    },
    error: (err) => {
      console.log('Error: ', err);
    },
  });}

  updateRecord(form: NgForm) {
    this.service.putPaymentDetail().subscribe({
      next: (res) => {
        this.service.refreshList();
        this.service.resetForm(form);
        this.toastr.info('Updated successfully', 'Payment Detail Register');
      },
      error: (err) => {
        console.log('Error: ', err);
      },
    });
  }

  //insertRecord(form: NgForm) {}
}
