import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-profile-service.service';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { GlobalRole } from '../../models/enums';


@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  roleEnum = GlobalRole;
  userRole: GlobalRole;

  currentUser: any;
  message: string;
  messages: string[];
  selectedNotification: any;
  ViewedNotifications = [
    {
      title: "You have been added to task #1"
    },
    {
      title: "You have been added to task #2"
    },
    {
      title: "You have been added to task #3"
    }
  ];

  NotNotifications = [
    {
      title: "Yoasdadu have been asdasdadded to task #5"
    },
    {
      title: "You have beasdasden added to task #6"
    },
    {
      title: "You asdasdasdhave been added to task #7"
    }
  ];

  hubConnection: HubConnection;

  constructor(private authService: AuthService, private router: Router, private userService: UserService) {}

  ngOnInit(): void {

    this.authService.currentUser$.subscribe((user) => {
      this.currentUser = user;
    });

    this.userService.getUserDetails().subscribe({
      next: (userData) => {
        this.currentUser = userData;

        this.hubConnection = new HubConnectionBuilder()
        .withUrl('http://localhost:5002/notification', { accessTokenFactory: () => userData.username })
        .build();
    
        this.hubConnection.start()
          .then(() => console.log("Connection started"))
          .catch((err) => console.log(err));
    
        this.hubConnection.on("Send", (msg) => {
          this.messages.push(msg);
        });

      },
      error: (error) => {
        console.error('An error occurred while fetching user profile:', error);
      }
    });

    this.authService.getGlobalRole().subscribe(
      {
        next: (role) => {
          this.userRole = role;
        },
        error: (response) => {
          console.log('Error getting global role');
        }
      }
    )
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

  isLoginRoute(): boolean {
    return this.router.url === '/login';
  }

  logout(): void {
    this.authService.logout();
  }
}
