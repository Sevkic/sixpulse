import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserLoginService } from '../../services/user-login.service';
import { AuthService } from '../../services/auth.service';
import { FormControl, FormGroup } from '@angular/forms';
import { tap } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  constructor(
    private router: Router,
    private userService: UserLoginService,
    private authService: AuthService 
  ) {}

  loginForm = new FormGroup({
    username: new FormControl(''),
    password: new FormControl('')
  });

  login() {
    const username = this.loginForm.value.username ?? "";
    const password = this.loginForm.value.password ?? "";

    this.userService.submitLogin(username, password)
      .pipe(
        tap(response => {
          if (response.token) {
            const token = response.token;
            // Čuvamo token u lokalnom skladištu
            this.authService.setAuthToken(token);
            this.router.navigate(['/home']);
          } else {
            console.log("Pogrešno korisničko ime ili lozinka.");
          }
        })
      )
      .subscribe({
        error: error => {
          alert('Pogrešno korisničko ime ili lozinka.');
          // Obrada greške prilikom komunikacije sa serverom
        }
      });
  }
}
