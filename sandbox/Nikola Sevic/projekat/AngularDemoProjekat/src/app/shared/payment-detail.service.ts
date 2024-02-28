import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { log } from 'console';
import { PaymentDetail } from './payment-detail.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentDetailService {

  url: string = environment.apiBaseUrl + '/PaymentCard'
  list: PaymentDetail[] = [];
  formData: PaymentDetail = new PaymentDetail();
  constructor(private http : HttpClient) { }
  

  refreshList(){
    this.http.get(this.url).subscribe(
      {
        next: res =>{
          this.list = res as PaymentDetail[];
        },
        error: err => { console.log(err) } 
      }
    )
  }
}
