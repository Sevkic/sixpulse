import { Component } from '@angular/core';
import { PaymentDetailFormComponent } from './payment-detail-form/payment-detail-form.component';
import { PaymentDetailService } from '../shared/payment-detail.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PaymentDetail } from '../shared/payment-detail.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-payment-details',
  standalone: true,
  imports: [
    PaymentDetailFormComponent,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './payment-details.component.html',
  styles: ``
})
export class PaymentDetailsComponent {

  constructor(public service: PaymentDetailService, private toastr : ToastrService){}

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.service.refreshList();
  }
  populateForm(selectedRecord: PaymentDetail){
    this.service.formData = Object.assign({},selectedRecord);
 


  }

  OnDelete(id: number)
  {
    if(confirm("Are you sure to to delete this record ?"))
    this.service.deletePaymentDetail(id)
    .subscribe({
      next: res => {
        this.service.list = res as PaymentDetail[];
        this.toastr.error('Succesfully deleted !' , 'Payment Detail Register');
      },
      error: err => {console.log(err)}
    })
  }

  maskCardNumber(cardNumber: string): string {
    return '*'.repeat(12) + cardNumber.slice(-4);
  }
  
}
