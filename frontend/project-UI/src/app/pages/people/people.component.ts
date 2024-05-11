import { Component, Inject, OnInit, inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import { error } from 'console';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { AddUserDialogComponent } from '../../components/dialogs/add-user-dialog/add-user-dialog.component';
import { PaginatorModule, PaginatorState } from 'primeng/paginator'; // Dodajte ovu liniju
import { LoadingService } from '../../services/loading.service';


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
  searchQuery : string = ""
  usersLenght : number = 0;
  pageNumber : number = 1;
  pageSize : number = 5;

  private userService : UserService = inject(UserService)

  constructor(public dialog : MatDialog,public tostr : ToastrService, private loadingService: LoadingService)
  {}

  ngOnInit(): void {
    this.loadingService.showLoader();

    this.userService.getNumberOfUsers().subscribe({
      next : (number) =>{
        this.usersLenght = number;
      },
      error : (error) =>{
        console.log("Error while fetching all users from database: " + error)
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

  onPageChange(event: PaginatorState): void {
    if (event && event.first !== undefined && event.rows !== undefined) {
      const pageNumber = Math.ceil(event.first / event.rows) + 1;
      const pageSize = event.rows;

      this.pageNumber = pageNumber;
      this.pageSize = pageSize
      
      this.userService.getAllUsers(this.searchQuery,pageNumber,pageSize).subscribe({
        next : (users) =>{
          this.users = users;
        },
        error : (error) =>{
          console.log("Error while fetching all users from database: " + error)
        }
      })
    }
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
    this.userService.getAllUsers(this.searchQuery,this.pageNumber,this.pageSize).subscribe({
      next : (users) =>{
        this.users = users;
      },
      error : (error) =>{
        console.log("Error while fetching all users from database: " + error)
      }
    })
  }

  openDialog()
  {
    const dialogRef = this.dialog.open(AddUserDialogComponent)
    
    dialogRef.afterClosed().subscribe(result => {
      this.userService.getAllUsers(this.searchQuery,this.pageNumber,this.pageSize).subscribe(
        {
          next: (users) => {
            this.users = users;
            this.loadingService.hideLoader();
          },
          error: (response) => {
            console.log(response);
          }
        }
      );
    });
  }

}
