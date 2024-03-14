import { Component, inject } from '@angular/core';
import { User } from '../../models/user.model';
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

  login() {
    this.userService.submitLogin(
      this.loginForm.value.username ?? '',
      this.loginForm.value.password ?? ''
    )
  }

}
