import { Component, Inject, OnInit, inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import { error } from 'console';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { AddUserDialogComponent } from '../../components/dialogs/add-user-dialog/add-user-dialog.component';

interface User{
  userId : number,
  firstName : string,
  lastName : string,
  username : string,
  email : string,
  profilePhotoPath : string,
  globalRoleId : number
};

@Component({
  selector: 'app-people',
  templateUrl: './people.component.html',
  styleUrl: './people.component.css'
})


export class PeopleComponent implements OnInit{

  users : User[] = [] 
  FilteredUsers : User[] = [] 
  searchQuery : string = ""

  private userService : UserService = inject(UserService)

  constructor(public dialog : MatDialog,public tostr : ToastrService)
  {}

  ngOnInit(): void {

    this.userService.getAllUsers().subscribe({
      next : (users) =>{
        this.users = users;
        this.FilteredUsers = users
      },
      error : (error) =>{
        console.log("Error while fetching all users from database: " + error)
      }
    })
  }

  globalRoleName(globalRoleId : number)
  {
    switch (globalRoleId) {
      case 1:
        return "Admin"
      case 2:
        return "Project Manager"
      default:
        return "Basic user"
    }
  }

  onSearchQueryChange()
  {
    if(this.searchQuery == "")
    {
      this.FilteredUsers = this.users
    }

    this.FilteredUsers = this.users.filter((user) => (user.firstName + " " + user.lastName).toLowerCase().includes(this.searchQuery.toLowerCase()))
  }

  openDialog()
  {
    const dialogRef = this.dialog.open(AddUserDialogComponent)
    
    dialogRef.afterClosed().subscribe(result => {
      this.userService.getAllUsers().subscribe(
        {
          next: (users) => {
            this.FilteredUsers = users;
          },
          error: (response) => {
            console.log(response);
          }
        }
      );
    });
  }

}
