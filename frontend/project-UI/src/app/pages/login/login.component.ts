import { Component, inject } from '@angular/core';
import { User } from '../../interfaces/user';
import { UserService } from '../../services/user.service';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: 'login.component.css'
})
export class LoginComponent {
  userService: UserService = inject(UserService);
  user: User | undefined;
  loginForm = new FormGroup({
    username: new FormControl(''),
    password: new FormControl('')
  });

  constructor() {}

  username: string  = "";
  password: string = "";

  login() {
    this.userService.submitLogin(
      this.loginForm.value.username ?? '',
      this.loginForm.value.password ?? ''
    )
  }

}
