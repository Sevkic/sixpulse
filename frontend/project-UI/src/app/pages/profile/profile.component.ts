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
  tempProfileImage: string | null = null;

  @ViewChild('fileInput') fileInput: ElementRef;


  constructor(private userService: UserService, private authService: AuthService) { }

  ngOnInit() {
    this.getUserProfile();
    this.tempUser = { ...this.user };
  }

  checkParams()
  {
    if(this.user.firstName=='' || this.user.lastName == '' || this.user.username == '' || this.user.email == '')
      return true;

    return false;
  }

  checkEmail()
  {
    if(this.user.email != '')
      {
        var pom = String(this.user.email).split("@");
        if(pom[1] != 'gmail.com' && this.user.email != '')
          return true;
      }
      return false;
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

  onFileSelected(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.tempProfileImage = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  uploadProfileImage(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    /*
    const currentUser = this.authService.getCurrentUser();
    if (currentUser && currentUser.nameid) {
      
      this.userService.uploadProfileImage(formData).subscribe({
        next: (response: any) => {
          console.log('Profilna slika uspešno učitana.');

          // Ako odgovor sadrži attachmentId, ažurirajte user.attachment
          if (response?.attachmentId) {
            this.user.attachment = { attachmentId: response.attachmentId };
          }

          // Ponovo učitaj profil da biste osigurali ažuriranje
          this.getUserProfile();
        },
        error: (err) => {
          console.error("Greška pri upload-u slike:", err);
          this.fileInput.nativeElement.value = ''; // Resetujte input nakon greške
        }
      });
      
    } else {
      console.error("User ID nije pronađen.");
    }
    */
  }

  saveChanges() {
    if (this.tempProfileImage) {
      const currentUser = this.authService.getCurrentUser();
      if (currentUser && currentUser.nameid) {
        const formData = new FormData();
        const imageFile = this.fileInput.nativeElement.files[0];
        formData.append('file', imageFile);

        /*
        this.userService.uploadProfileImage(formData).subscribe({
          next: (response: any) => {
            if (response?.attachmentId) {
              this.user.attachment = { attachmentId: response.attachmentId };
            }
          },
          error: (err) => {
            console.error("Greška pri upload-u slike:", err);
            this.fileInput.nativeElement.value = ''; // reset
          }
        });
        */
      }
    }

    // Spremi ostale podatke
    const newUserDetails = {...this.user}
    delete newUserDetails.globalRole;

    this.userService.saveUserDetails(newUserDetails).subscribe({
      next: (response) => {
        console.log("Promene su uspešno sačuvane.");
        this.tempUser = { ...this.user }; // ažuriraj tempUser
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
