import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserLoginService } from './services/user-login.service';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent{
  title = 'project-UI';

  constructor(
    private router: Router,
    private authService: AuthService,
  )
  {}

  // ngOnInit(): void {
  //   if (!this.authService.isLoggedIn()) {
  //     setTimeout(() => {
  //       this.router.navigate(["login"]);
  //     }, 2000);
  //   } else {
  //     // Postavljamo timeout na 1 sekundu
  //     setTimeout(() => {
  //       this.router.navigate(["home"]);
  //     }, 1000);
  //   }
  // }

  
}
