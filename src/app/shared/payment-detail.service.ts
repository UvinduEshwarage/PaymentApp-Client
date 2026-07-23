import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { PaymentDetail } from './payment-detail.model';

@Injectable({
  providedIn: 'root',
})
export class PaymentDetailService {
  url: string = `${environment.apiBaseUrl}/PaymentDetail`;
  // list: PaymentDetail[] = [];
  list = signal<PaymentDetail[]>([]);
  formData: PaymentDetail = new PaymentDetail();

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
}
