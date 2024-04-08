import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { FormControl, FormGroup } from '@angular/forms';
import { UserLoginService } from '../../services/user-login.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  constructor(private router: Router, private userService: UserLoginService) {}

  loginForm = new FormGroup({
    username: new FormControl(''),
    password: new FormControl('')
  });

  login() {
    const username = this.loginForm.value.username ?? "";
    const password = this.loginForm.value.password ?? "";

    this.userService.submitLogin(username, password)
      .subscribe(
        (response) => {
          // Proverite odgovor sa servera
          // Ako je prijava uspešna, preusmerite korisnika na "home" stranicu
          // Ako nije, možete prikazati odgovarajuću poruku korisniku ili preduzeti druge akcije
          if (response.success) {
            this.router.navigate(['/home']);
          } else {
            console.log("NISTANISTA");
          }
        },
        (error) => {
          console.error('Error:', error);
          // Greška prilikom komunikacije sa serverom, možete prikazati poruku ili preduzeti druge akcije
        }
      );
  }
}
