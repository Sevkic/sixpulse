import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-profile-service.service';
import {HubConnection, HubConnectionBuilder} from '@microsoft/signalr'
import { OverlayPanelModule } from 'primeng/overlaypanel';


@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
openNotifications() {
throw new Error('Method not implemented.');
}

  currentUser: any;
  message: string;
  messages: string[];
  public HubConnection : HubConnection;

  echo()
  {
    this.HubConnection.invoke("Echo",this.message);
  }

  constructor(private authService: AuthService, private router: Router, private userService: UserService,) {}

  ngOnInit(): void {
    this.getUserProfile();

    this.HubConnection = new HubConnectionBuilder()
    .withUrl('http://localhost:5002/notification')
    .build();

    this.HubConnection.start()
    .then(() => {console.log("Connection started")})
    .catch((err) => console.log(err))

    this.HubConnection.on("Send",(msg) => {
      this.messages.push(msg)
    })
  }


  getUserProfile(): void {
    this.userService.getUserDetails().subscribe({
      next: (userData) => {
        this.currentUser = userData;
      },
      error: (error) => {
        console.error('An error occurred while fetching user profile:', error);
      }
    });
  }

  logout(): void {
    this.authService.clearAuthToken();
    this.router.navigate(['/login']);
  }

}
