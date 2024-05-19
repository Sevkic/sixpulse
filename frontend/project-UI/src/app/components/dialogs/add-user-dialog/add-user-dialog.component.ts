import { DialogRef } from '@angular/cdk/dialog';
import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../../services/user.service';
import { GlobalRole, User } from '../../../models/user.model';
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

  users : User[] = [] ;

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

    this.userService.getAllUsers('',1,5).subscribe({
      next : (users) =>{
        this.users = users;
        this.loadingService.hideLoader();
      },
      error : (error) =>{
        console.log("Error while fetching all users from database: " + error)
      }
    })
  }

  checkUsername()
  {
    for(let user of this.users)
      if(user.username === this.username)
        return true;

    return false;
  }

  emailPattern = /^([a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4})$/;

  checkEmail()
  {
    if(this.email != '')
      {
        if(!this.emailPattern.test(this.email))
          return true;
      }
      return false;
  }

  checkConfirmPassword()
  {
    if(this.confirmPassword != '' && this.password != this.confirmPassword)
      return true;

    return false;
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

  checkFirstLetter(string: string)
  {
    const firstChar = string.charAt(0);
    if(string != '' && !firstChar?.match(/[A-Za-z]/))
      return true;

    return false;
  }

  public checkTitle(string: string)
  {
    if(string?.trim() == '')
      return true;

    return false;
  }

  checkAll()
  {
    return (this.checkTitle(this.firstName) || this.checkTitle(this.lastName) 
      || this.checkTitle(this.username) || this.checkTitle(this.email) 
      || this.checkTitle(this.password) || this.checkTitle(this.confirmPassword))
  }
}
