import { Component, OnInit } from '@angular/core';
import { PaymentDetailForm } from './payment-detail-form/payment-detail-form';
import { PaymentDetailService } from '../shared/payment-detail.service';
import { CommonModule } from '@angular/common';
import { PaymentDetail } from '../shared/payment-detail.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-payment-details',
  imports: [PaymentDetailForm, CommonModule],
  standalone: true,
  templateUrl: './payment-details.html',
  styles: ``,
})
export class PaymentDetails implements OnInit {
  constructor(
    public service: PaymentDetailService,
    private toastr: ToastrService,
  ) {}

  ngOnInit(): void {
    this.service.refreshList();
  }
  populateForm(selectedRecord: PaymentDetail) {
    this.service.formData = Object.assign({}, selectedRecord);
  }
  onDelete(id: number) {
    if (confirm('Are you sure to delete this record?'))
      this.service.deletePaymentDetail(id).subscribe({
        next: (res) => {
          console.log(res);
          this.service.refreshList();
          this.toastr.error('Deleted successfully', 'Payment Detail Register');
        },
        error: (err) => {
          console.log('Error: ', err);
        },
      });
  }
}
