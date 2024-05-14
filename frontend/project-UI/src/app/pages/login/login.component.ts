import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserLoginService } from '../../services/user-login.service';
import { AuthService } from '../../services/auth.service';
import { FormControl, FormGroup } from '@angular/forms';
import { tap } from 'rxjs/operators';
import { LoadingService } from '../../services/loading.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {


  isLoading = false;

  constructor(
    private router: Router,
    private userService: UserLoginService,
    private authService: AuthService,
    private loadingService: LoadingService
  ) {}

  loginForm = new FormGroup({
    username: new FormControl(''),
    password: new FormControl('')
  });

  login() {

    this.loadingService.showLoader();
    const username = this.loginForm.value.username ?? "";
    const password = this.loginForm.value.password ?? "";

    this.userService.submitLogin(username, password)
      .pipe(
        tap(response => {
          this.loadingService.hideLoader();
          if (response.token) {
            this.loadingService.showLoader();
            const token = response.token;
            // Čuvamo token u lokalnom skladištu
            this.authService.setAuthToken(token);
            this.router.navigate(['/home']);
          } else {
            this.loginForm.setErrors({invalidLogin: true});
          }
        })
      )
      .subscribe({
        error: error => {
          this.loadingService.hideLoader();
          this.loginForm.setErrors({invalidLogin: true});
          // Obrada greške prilikom komunikacije sa serverom
        }
      });
  }
}
