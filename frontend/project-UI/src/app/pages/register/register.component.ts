import { Component } from '@angular/core';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {


  FirstName: string = "";
  LastName: string = "";
  username: string  = "";
  Email: string = "";
  password: string = "";
  confirmpassword: string = "";
  selectedRole: string | undefined;

  signIn() {
    console.log('First Name:', this.FirstName);
    console.log('Last Name:', this.LastName);
    console.log('Username:', this.username);
    console.log('Email:', this.Email);
    console.log('Password:', this.password);
    console.log('Confirm Password:', this.confirmpassword);
    console.log('Selected Role:', this.selectedRole);
  }
  

}
