import { Component, OnInit } from '@angular/core';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../services/project.service';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { error } from 'console';
import { response } from 'express';
import { LoadingService } from '../../services/loading.service';
import { Sort } from '@angular/material/sort';
import { formatDate } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { GlobalRole } from '../../models/enums';

interface Status{
  id : number,
  name : string
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent implements OnInit {

  projects: Project[] = [];
  statuses : Status[] = []
  sortField: string = ''; // polje po kojem se vrši sortiranje
  sortOrder: number = 1; // redosled sortiranja (1 - rastući, -1 - opadajući)
  searchTerm: string = ''; // Tekst pretrage
  activeIndex: number[] = [];
  refresh: number = 1;
  sortedData: IStatusProject[] = [];

  roleEnum = GlobalRole;
  userRole: GlobalRole;

  constructor(private projectService: ProjectService, private loadingService : LoadingService, protected authService: AuthService){}

  ngOnInit(): void {
    this.authService.getGlobalRole().subscribe(
      {
        next: (role) => {
          this.userRole = role;
        },
        error: (response) => {
          console.log('Error getting global role');
        }
      }
    )

    this.projectService.getAllProjects().subscribe(
      {
        next: (projects) => {
          this.projects = projects;

          this.projectService.getAllProjectStatuses().subscribe(
            {
              next: (statuses) => {
                this.statuses = statuses;

                for(let item of statuses)
                {
                  this.sortedData.push({status: item, projects: this.projects.filter(p => p.status == item.name)});
                }
              },
              error: (response) => {
                console.log(response);
              }
            }
          );
        },
        error: (response) => {
          console.log(response);
        }
      }
    );

    this.projectService.newProjectSubject.subscribe(newProjectId => 
      {
        this.projectService.getProjectById(newProjectId).subscribe(
          {
            next: (project) => {
              this.projects.push(project);
              this.refresh == 2? 1 : 2; //da bi se trigger-ovao refresh HTML view-a
              this.loadingService.hideLoader();
            },
            error: (response) => {
              console.log('Nije dodat projekat');
            }
          }
        )
      }
    );

    this.resetAccordion();
  }

  getStatusProjectsCount(status: string): number {
    const normalizedStatus = status.toLowerCase();
    switch (normalizedStatus) {
        case 'active':
            return this.projects.filter(project => project.status.toUpperCase() === 'ACTIVE').length;
        case 'on hold':
            return this.projects.filter(project => project.status.toUpperCase() === 'ON HOLD').length;
        case 'closed':
            return this.projects.filter(project => project.status.toUpperCase() === 'CLOSED').length;
        default:
            return 0;
    }
  }


  getProjectsByStatus(status: string): any[] {
    return this.projects.filter(project => project.status === status);
  }

  sortTable(field: string): void {
    if (this.sortField === field) {
      this.sortOrder = -this.sortOrder; // promeni redosled sortiranja
    } else {
      this.sortField = field;
      this.sortOrder = 1; // vraćamo se na podrazumevani redosled sortiranja
    }

    // Sortiranje projekata
    this.projects.sort((a : any, b : any) => {
      const valueA = a[field];
      const valueB = b[field];

      if (typeof valueA === 'string' && typeof valueB === 'string') {
        return valueA.localeCompare(valueB) * this.sortOrder;
      } else {
        return (valueA - valueB) * this.sortOrder;
      }
    });
  }

  openAccordionTab(): void {
    const activeProjectIndex = this.projects.some(project => project.status === "ACTIVE" && project.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
    const holdProjectIndex = this.projects.some(project => project.status === "ON HOLD" && project.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
    const closedProjectIndex = this.projects.some(project => project.status === "CLOSED" && project.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
  
    this.activeIndex = [];
  
    if (activeProjectIndex) {
      this.activeIndex.push(0);
    } 
    if (holdProjectIndex) {
      this.activeIndex.push(1);
    } 
    if (closedProjectIndex) {
      this.activeIndex.push(2);
    } 
  }

  resetAccordion(): void {
    this.activeIndex = [0];
  }

  clearTextInput(event : Event){
    this.searchTerm = ''
    this.resetAccordion()
  }


  formateDate(dateString: string): string {
    const date = new Date(dateString); // Parsiranje stringa u Date objekat
    const month = new Intl.DateTimeFormat('en', { month: 'long' }).format(date);
    const year = date.getFullYear();
    const day = date.getDay();
    const formatiranString = `${day} ${month} ${year}`;
    return formatiranString;
  }

  receiveDataFromFilter(data : any)
  {
    this.projectService.getAllProjects(
      this.searchTerm,
      data.startdate,
      data.enddate,
      data.status,
      data.manager
    ).subscribe({
      next : (projects) => {
        this.projects = projects;

        for(let i = 0; i < this.statuses.length; i++)
        {
          this.sortedData[i].projects = this.projects.filter(p => p.status == this.sortedData[i].status.name);
        }
      },
      error : (error) => {
        console.log(error)
      }
    })
    this.searchTerm ? this.openAccordionTab() : this.resetAccordion()
  }
  
  sortData(sort: Sort, index: number) {
    this.sortedData[index].projects = this.projects.filter(p => p.status == this.sortedData[index].status.name);

    if (!sort.active || sort.direction === '') {
      return;
    }

    this.sortedData[index].projects.sort((a, b) => {
      const isAsc = sort.direction === 'asc';
      switch (sort.active) {
        case 'title':
          return compare(a.name, b.name, isAsc);
        case 'startline':
          return compare(a.startline, b.startline, isAsc);
        case 'deadline':
          return compare(a.deadline, b.deadline, isAsc);
        default:
          return 0;
      }
    });
  }

  formatSpecifiedDate(date: Date | undefined): string {
    return date ? formatDate(date, 'yyyy-MM-dd', 'en-US') : '';
  }
}

function compare(a: number | string | Date, b: number | string | Date, isAsc: boolean) {
  return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
}

export interface IStatusProject
{
  status: Status;
  projects: Project[];
}