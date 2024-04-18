import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UserService } from '../../services/user-profile-service.service';
import { AuthService } from '../../services/auth.service';
@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: any = {};

  @ViewChild('fileInput') fileInput: ElementRef;
  

  constructor(private userService: UserService, private authService: AuthService) {}
  
  ngOnInit() {
    this.getUserProfile();
  }

  getUserProfile() {
    this.userService.getUserDetails().subscribe({
      next: (userData) => {
        this.user = userData;
      }
    });
  }
  
  saveChanges(): void {
    this.userService.saveCurrentUserDetails(this.user).subscribe({
      next: (response) => {
        console.log('Changes have been successfully saved.');
      },
      error: (error) => {
        console.error('An error occurred while saving changes:', error);
      }
    });
  }
  
  onProfileImageClick() {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: any) {
    if (event.target.files.length > 0) {
        const file = event.target.files[0];
        this.uploadProfileImage(file);
    }
  }

  uploadProfileImage(file: File) {
    const formData = new FormData();
    formData.append('file', file);
  
    const currentUser = this.authService.getCurrentUser();
    if (currentUser && currentUser.nameid) {
      const userId = currentUser.nameid;
      this.userService.uploadProfileImage(userId, formData).subscribe({
        next: (response) => {
          console.log('Profile image uploaded successfully.');
          this.getUserProfile();
        },
        error: (error) => {
          console.error('An error occurred while uploading profile image:', error);
        }
      });
    } else {
      console.error('Unable to get user ID from token.');
    }
  }


  changePassword() {
    // Implementirajte logiku za promenu šifre
  }
}
