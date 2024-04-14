import { Component, EventEmitter, Inject, OnInit, Output, inject } from '@angular/core';
import { ProjectService } from '../../services/project.service';

interface Status{
  id : number,
  name : string
}


@Component({
  selector: 'app-detect-filter-expandable-bar-projects',
  templateUrl: './detect-filter-expandable-bar-projects.component.html',
  styleUrls: ['./detect-filter-expandable-bar-projects.component.css']
})
export class DetectFilterExpandableBarProjectsComponent implements OnInit{
  
  @Output() eventEmitter = new EventEmitter<any>();

  expanded = false;
  statuses : Status[] = []
  projectService : ProjectService = inject(ProjectService)
  
  title: string = '';
  startdate: string = '';
  enddate: string = '';
  status : number | undefined;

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

  }

  toggleExpand(event: Event) {
    event.stopPropagation();
    this.expanded = !this.expanded;
  }

  onInputChange(field: string, value: string) {
    console.log(`${field} changed to: ${value}`);
  }

  clearFilters() {
    console.log('Filters cleared');
  }

  applyFilters() {
    const data = {
      title: this.title,
      startdate: this.startdate,
      enddate: this.enddate,
      status: this.status
    }
    this.eventEmitter.emit(data);
  }
}
