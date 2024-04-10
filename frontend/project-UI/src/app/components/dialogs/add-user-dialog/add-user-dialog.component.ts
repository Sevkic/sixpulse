import { DialogRef } from '@angular/cdk/dialog';
import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-user-dialog',
  templateUrl: './add-user-dialog.component.html',
  styleUrl: './add-user-dialog.component.css'
})
export class AddUserDialogComponent {
  @ViewChild('userForm') userForm!: NgForm;
  firstName: string = '';
  lastName: string = '';
  username: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  selectedOption: string = 'option1';

  constructor(public dialogRef: DialogRef,public toastr : ToastrService)
  {

  }

  submitForm() {
    if (this.userForm.valid) {
      // Ovde možete dodati logiku za obradu podataka koji su uneti u formu
      console.log('Form submitted');
      console.log('First Name:', this.firstName);
      console.log('Last Name:', this.lastName);
      console.log('Username:', this.username);
      console.log('Username:', this.email);
      console.log('Password:', this.password);
      console.log('Confirm Password:', this.confirmPassword);
      console.log('Selected Option:', this.selectedOption);
    } else {
      this.toastr.error("Bad input")
    }
  }
}
