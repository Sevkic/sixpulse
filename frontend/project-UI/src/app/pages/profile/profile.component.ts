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
  defaultProfilePic: string = 'frontend\project-UI\src\assets\images\profilepic.png';


  @ViewChild('fileInput') fileInput: ElementRef;
  

  constructor(private userService: UserService, private authService: AuthService) {}
  
  ngOnInit() {
    this.getUserProfile();
    this.tempUser = { ...this.user };
  }

  getUserProfile() {
    this.userService.getUserDetails().subscribe({
      next: (userData) => {
        console.log(userData);
        this.user = userData;
        this.tempUser = { ...this.user };
      }
    });
  }

  saveChanges() {
    this.userService.saveUserDetails(this.user).subscribe({
      next: () => {
        console.log('Promene su uspešno sačuvane.');
      },
      error: (error) => {
        console.error('Greška pri čuvanju promena:', error);
      },
    });
  }

  transformToWebPath(filePath: string): string {
    // Ako je putanja apsolutna, transformiši je u relativnu
    return filePath.replace(/\\/g, '/').replace(/^[A-Za-z]:/, '');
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
        next: () => {
          console.log('Slika uspešno upload-ovana.');
          this.getUserProfile();
        },
        error: (error) => {
          console.error('Greška pri upload-u slike:', error);
        },
      });
    } else {
      console.error('Nije moguće dobiti korisnički ID iz tokena.');
    }
  }


  changePassword() {
    // Implementirajte logiku za promenu šifre
  }
}
