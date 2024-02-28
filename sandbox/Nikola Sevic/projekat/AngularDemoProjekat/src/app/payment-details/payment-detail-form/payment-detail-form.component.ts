import { Component } from '@angular/core';
import { PaymentDetailService } from '../../shared/payment-detail.service';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { PaymentDetail } from '../../shared/payment-detail.model';
import { ToastrComponentlessModule, ToastrModule, ToastrService } from 'ngx-toastr';
import { MaskCardNumberPipe } from '../../mask-card-number.pipe';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-payment-detail-form',
  standalone: true,
  imports: [FormsModule,ReactiveFormsModule,MaskCardNumberPipe,CommonModule],
  templateUrl: './payment-detail-form.component.html',
  styles: ``
})
export class PaymentDetailFormComponent {

  constructor(public service: PaymentDetailService, private toastr : ToastrService){}

  cardType: string = '';


  iconPath: string = '';

  detectCardType(cardNumber: string) {
    const visaRegex = /^4[0-9]{3}/;
    const masterCardRegex = /^5[1-5][0-9]{2}/;
  
    if (visaRegex.test(cardNumber)) {
      this.iconPath = 'assets/icons/visa.jpg'; 
    } else if (masterCardRegex.test(cardNumber)) {
      this.iconPath = 'assets/icons/mastercard.jpg'; 
    } else {
      this.iconPath = '';
    }
  }

  onSubmit(form: NgForm){
    this.service.formSubmitted = true;
    if(form.valid)
    {
      if(this.service.formData.id == 0)
        this.insertRecord(form);
      else
        this.updateRecord(form);
    }else
    {
      this.toastr.error('Your input is not right !');
    }
    
  }

 


  insertRecord(form: NgForm)
  {
    this.service.postPaymentDetail()
    .subscribe({
      next: res => {
        this.service.list = res as PaymentDetail[];
        this.service.resetForm(form);
        this.toastr.success('Inserted succesfully' , 'Payment Detail Register');
      },
      error: err => {console.log(err)}
    })
  }

  updateRecord(form: NgForm)
  {
    this.service.putPaymentDetail()
    .subscribe({
      next: res => {
        this.service.list = res as PaymentDetail[];
        this.service.resetForm(form);
        this.toastr.info('Updated succesfully' , 'Payment Detail Register');
      },
      error: err => {console.log(err)}
    })
  }

  

}
