import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { log } from 'console';
import { PaymentDetail } from './payment-detail.model';
import { NgForm } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class PaymentDetailService {

  url: string = environment.apiBaseUrl + '/PaymentCard'
  list: PaymentDetail[] = [];
  formData: PaymentDetail = new PaymentDetail();
  formSubmitted: boolean = false;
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

  postPaymentDetail(){
    return this.http.post(this.url,this.formData)
  }

  putPaymentDetail(){
    return this.http.put(this.url + '/'+ this.formData.id,this.formData)
  }
  deletePaymentDetail(id: number){
    return this.http.delete(this.url + '/'+ id)
  }

  resetForm(form: NgForm){
    form.form.reset()
    this.formData = new PaymentDetail();
    this.formSubmitted = false;
  }


  detectCardType(cardNumber: string): string {
    if (cardNumber.startsWith('4')) {
      return 'visa';
    } else if (cardNumber.startsWith('5')) {
      return 'mastercard';
    }
    // Dodajte dodatne uslove za druge tipove kartica
    return 'unknown';
  }
}
