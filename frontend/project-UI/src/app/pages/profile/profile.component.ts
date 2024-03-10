import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  edit = false;
  
  enableEdit()
  {
    this.edit = true;
  }

  disableEdit()
  {
    this.edit = false;
  }

}
