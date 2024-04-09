import { Component, Inject, OnInit, inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import { error } from 'console';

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

  private userService : UserService = inject(UserService)


  ngOnInit(): void {

    this.userService.getAllUsers().subscribe({
      next : (users) =>{
        this.users = users;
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

}
