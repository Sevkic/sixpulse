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
  tempUser: any = {};

  @ViewChild('fileInput') fileInput: ElementRef;
  

  constructor(private userService: UserService, private authService: AuthService) {}
  
  ngOnInit() {
    this.getUserProfile();
    this.tempUser = { ...this.user };
  }

  getUserProfile() {
    this.userService.getUserDetails().subscribe({
      next: (userData) => {
        console.log('User Data:', userData);

        if (!userData.attachment) {
          userData.attachment = null;
        }

        this.user = userData;
        this.tempUser = { ...this.user };
      },
      error: (err) => {
        console.error("Greška pri dobijanju korisničkih podataka:", err);
      }
    });
  }

  getProfileImage() {
    if (this.user?.attachment?.attachmentId) {
        const attachmentId = this.user.attachment.attachmentId;
        return `http://localhost:5002/api/attachment/${attachmentId}`;
    } else {
        return 'assets/images/profilepic.png';
    }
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
            next: (response: any) => {
                console.log('Profilna slika uspešno postavljena.');
                
                const attachmentId = response?.attachmentId ?? null;

                if (attachmentId) {
                    this.user.attachment = { attachmentId: attachmentId };
                } else {
                    console.warn("Attachment ID nije pronađen u odgovoru.");
                }
                this.getUserProfile();
            },
            error: (err) => {
                console.error("Greška pri upload-u slike:", err);
            }
        });
    } else {
        console.error("Korisnički ID nije pronađen.");
    }
}

  saveChanges() {
    this.userService.saveUserDetails(this.user).subscribe({
      next: (response) => {
        console.log("Promene su uspešno sačuvane.");
        this.tempUser = { ...this.user };
      },
      error: (err) => {
        console.error("Greška pri čuvanju promena:", err);
      }
    });
  }


  changePassword() {
    // Implementirajte logiku za promenu šifre
  }
}
