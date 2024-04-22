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
            console.log('Korisnički podaci:', userData);
            this.user = userData;
        },
        error: (error) => {
            console.error('Greška prilikom učitavanja profila:', error);
            this.user = {
                firstName: '',
                lastName: '',
                username: '',
                email: '',
                globalRole: '',
                attachment: {
                    url: 'assets/images/profilepic.png',
                },
            };
        },
    });
}


  saveChanges() {
    const updatedUserDetails = {
        email: this.user.email,
        firstName: this.user.firstName,
        lastName: this.user.lastName,
        username: this.user.username,
        globalRole: this.user.globalRole,
        attachment: this.user.attachment,
    };

    this.userService.saveUserDetails(updatedUserDetails).subscribe({
        next: () => {
            console.log('Promene su uspešno sačuvane.');
        },
        error: (error) => {
            console.error('Greška prilikom čuvanja promena:', error);
        },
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
    const uniqueFileName = `${Date.now()}-${file.name}`;
    formData.append('file', file, uniqueFileName); 
    const currentUser = this.authService.getCurrentUser();
    if (currentUser && currentUser.nameid) {
        const userId = currentUser.nameid;

        this.userService.uploadProfileImage(userId, formData).subscribe({
            next: () => {
                console.log('Profilna slika je uspešno učitana.');
                this.getUserProfile(); 
            },
            error: (error) => {
                console.error('Greška pri učitavanju profilne slike:', error);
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
