import { Component, ElementRef, ViewChild } from '@angular/core';
import { UserService } from '../../services/user-profile-service.service';
import { ActivatedRoute } from '@angular/router';

export default interface userInfoPage{
  firstName: string,
  lastName: string,
  username: StreamPipeOptions,
  email: string,
  numberOfActiveProject: number,
  currentTaskAssigned: number
  currentWorkload: Number,
  globalRole: string,
  picture: string
}

@Component({
  selector: 'app-user-page',
  templateUrl: './user-page.component.html',
  styleUrl: './user-page.component.css'
})

export class UserPageComponent {
  user: userInfoPage;
  userId : number

  constructor(private userService : UserService,private route: ActivatedRoute){}

  ngOnInit() {
    this.userId = Number(this.route.snapshot.paramMap.get('id'));
    this.getUserProfile();
  }

  getUserProfile() {
    this.userService.getUserInfoById(this.userId).subscribe({
      next: (userData) => {
        this.user = userData;
      },
      error: (err) => {
        console.error("Greška pri dobijanju korisničkih podataka:", err);
      }
    });
  }
}
