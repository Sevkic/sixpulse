import { Component, EventEmitter, Inject, OnInit, Output, inject } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { UserService } from '../../services/user.service';

interface Status{
  id : number,
  name : string
}

interface Manager{
  userId : number,
  firstName : string,
  lastName : string,
  username : string,
  email : string,
  profilePhotoPath : string,
}


@Component({
  selector: 'app-detect-filter-expandable-bar-projects',
  templateUrl: './detect-filter-expandable-bar-projects.component.html',
  styleUrls: ['./detect-filter-expandable-bar-projects.component.css']
})
export class DetectFilterExpandableBarProjectsComponent implements OnInit{
  
  @Output() eventEmitter = new EventEmitter<any>();
  @Output() ClearEmitter = new EventEmitter<any>();

  expanded = false;
  statuses : Status[] = []
  managers : Manager[] = []
  projectService : ProjectService = inject(ProjectService)
  userService : UserService = inject(UserService)
  
  title: string = '';
  startdate: string = '';
  enddate: string = '';
  status : number = 0;
  managerId : number = 0;

  constructor() { }

  ngOnInit(): void {
    
    this.projectService.getAllProjectStatuses().subscribe({
      next : (statuses) => {
        this.statuses = statuses
      },
      error : (error) => {
        console.log(error)
      }
    })

    this.userService.getAllManagers().subscribe({
      next : (managers) => {
        console.log(managers)
        this.managers = managers
      },
      error : (error) => {
        console.log(error)
      }
    })

  }

  toggleExpand(event: Event) {
    event.stopPropagation();
    this.expanded = !this.expanded;
  }

  onInputChange(field: string, value: string) {
    console.log(`${field} changed to: ${value}`);
  }

  clearFilters() {
    this.startdate = '';
    this.enddate = '';
    this.status = 0;
    this.managerId = 0;
    this.applyFilters();
    this.ClearEmitter.emit()
  }

  applyFilters() {
    const data = {
      startdate: this.startdate,
      enddate: this.enddate,
      status: this.status,
      manager : this.managerId
    }
    console.log(data)
    this.eventEmitter.emit(data);
  }
}
