import { Component, inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import { FormGroup, FormControl } from '@angular/forms';
import { User } from '../../interfaces/user';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  userService: UserService = inject(UserService);
  user: User | undefined;
  registerForm = new FormGroup({
    firstName: new FormControl(''),
    lastName: new FormControl(''),
    username: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl(''),
    confirmPassword: new FormControl(''),
    role: new FormControl('')
  });

  FirstName: string = "";
  LastName: string = "";
  username: string  = "";
  Email: string = "";
  password: string = "";
  confirmpassword: string = "";
  selectedRole: string | undefined;

  signUp() {
    this.userService.submitRegister(
      this.registerForm.value.firstName ?? '',
      this.registerForm.value.lastName ?? '',
      this.registerForm.value.username ?? '',
      this.registerForm.value.password ?? '',
      this.registerForm.value.email ?? '',
      this.registerForm.value.role ?? ''
    )
  }
  

}
