import { DialogRef } from '@angular/cdk/dialog';
import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../../services/user.service';
import { GlobalRole } from '../../../models/user.model';
import { LoadingService } from '../../../services/loading.service';

@Component({
  selector: 'app-add-user-dialog',
  templateUrl: './add-user-dialog.component.html',
  styleUrl: './add-user-dialog.component.css'
})
export class AddUserDialogComponent implements OnInit{
  @ViewChild('userForm') userForm!: NgForm;

  firstName: string = '';
  lastName: string = '';
  username: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  selectedRole: number = 3;

  public roles: GlobalRole[] = [];

  private userService: UserService = inject(UserService);

  constructor(public dialogRef: DialogRef,public toastr : ToastrService, private loadingService: LoadingService)
  {

  }
  ngOnInit(): void {
    this.userService.GetAllGlobalRoles().subscribe({
      next : (roles) =>{
        this.roles = roles
      },
      error : (error) =>{
        console.log("Error while fetching roles: " + error)
      }
    })
  }

  submitForm() {
    console.log(this.selectedRole.valueOf());
    if (this.userForm.valid) {

      if(this.password !== this.confirmPassword){
        this.toastr.error("Password not matching!")
        return
      }

      if(this.selectedRole !== undefined)
      {
        this.loadingService.showLoader();
        console.log(this.selectedRole);
        this.userService.registerNewUser(this.firstName,this.lastName,this.username,this.password,this.email,this.selectedRole).subscribe({
          next: (response: any) => {
            this.toastr.success('User successfully added');
            this.dialogRef.close();
          },
          error: (error) => {
            this.toastr.error('Failed to add user');
            console.error('Error occurred while adding user:', error);
            this.loadingService.hideLoader();
          }
        });
      }

    } else {
      this.toastr.error("Bad input")
    }
  }

  selectRole(roleId: string)
  {
    let id = parseInt(roleId);
    this.selectedRole = id;
  }
}
