import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { PaymentDetail } from './payment-detail.model';
import { NgForm } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class PaymentDetailService {
  url: string = `${environment.apiBaseUrl}/PaymentDetail`;
  // list: PaymentDetail[] = [];
  list = signal<PaymentDetail[]>([]);
  formData: PaymentDetail = new PaymentDetail();
  formSubmitted: boolean = false;

  constructor(private http: HttpClient) {}

  refreshList() {
    // console.log(`URL: ${this.url}`);
    this.http.get<PaymentDetail[]>(this.url).subscribe({
      next: (res) => {
        // console.log('Response: ', res);
        this.list.set(res);
      },
      error: (err) => {
        console.log('HTTP Error: ', err);
      },
    });
  }
  //post method

  postPaymentDetail() {
    return this.http.post(this.url, this.formData);
  }
  //put method

  putPaymentDetail() {
    return this.http.put<PaymentDetail>(
      `${this.url}/${this.formData.paymentDetailId}`,
      this.formData,
    );
  }
  //Delete method
  deletePaymentDetail(id: number) {
    return this.http.delete<PaymentDetail>(`${this.url}/${id}`);
  }

  resetForm(form: NgForm) {
    form.form.reset();
    this.formData = new PaymentDetail();
    this.formSubmitted = false;
  }
}
