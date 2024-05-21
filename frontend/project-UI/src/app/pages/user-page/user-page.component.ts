import { Component, ElementRef, ViewChild } from '@angular/core';
import { UserService } from '../../services/user-profile-service.service';

@Component({
  selector: 'app-user-page',
  templateUrl: './user-page.component.html',
  styleUrl: './user-page.component.css'
})
export class UserPageComponent {
  user: any = {};
  tempUser: any = {};
  tempProfileImage: string | null = null;

  @ViewChild('fileInput') fileInput: ElementRef;

  constructor(private userService : UserService){}

  ngOnInit() {
    this.getUserProfile();
    this.tempUser = { ...this.user };
  }

  getUserProfile() {
    this.userService.getUserDetails().subscribe({
      next: (userData) => {
        this.user = userData;
        this.tempUser = { ...this.user };
      },
      error: (err) => {
        console.error("Greška pri dobijanju korisničkih podataka:", err);
      }
    });
  }

  getProfileImage() {
    return this.tempProfileImage || (this.user?.attachment?.attachmentId ? 
      `http://localhost:5002/api/attachment/${this.user.attachment.attachmentId}` :
      'assets/images/profilepic.png');
  }
  onProfileImageClick() {
    this.fileInput.nativeElement.click();
  }

 
}
