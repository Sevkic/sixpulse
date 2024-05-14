import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../services/project.service';
import { Dialog } from '@angular/cdk/dialog';
import { NewTaskDialogComponent } from '../../components/new-task-dialog/new-task-dialog.component';
import { AddSubprojectDialogComponent } from '../../components/dialogs/add-subproject-dialog/add-subproject-dialog.component';
import { LoadingService } from '../../services/loading.service';
import { ProjectRole } from '../../models/enums';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrl: './project.component.css'
})
export class ProjectComponent implements OnInit{
  projectService: ProjectService = inject(ProjectService);
  project?: Project | undefined;
  projectId: number = 0;
  childRefresh: boolean = false;

  userProjectRole: ProjectRole = ProjectRole.UNDEFINED;
  roleEnum = ProjectRole;

  constructor(private route: ActivatedRoute, public dialog: Dialog, private addSubDialog : AddSubprojectDialogComponent, private loadingService: LoadingService, protected authService: AuthService){
  }

  ngOnInit(){
    this.projectId = Number(this.route.snapshot.paramMap.get('id'));
    console.log("Projekat: ", this.route.snapshot.paramMap.get('id'));
    //dovuci projekat iz baze
    this.projectService.getProjectById(this.projectId).subscribe(
      {
        next: (project) => {
          this.project = project;

          this.authService.getProjectRole(this.projectId).subscribe(
          {
            next: (response) => {
              this.userProjectRole = response;
              console.log("PROJECT COMPONENT USER PROJECT ROLE: ", this.userProjectRole);
            }
          });
        },
        error: (response) => {
          console.log("Oprem");
          console.log(response);
        }
      }
    );

    console.log(this.route.toString());
  }


  addSubProject()
  {
    this.addSubDialog.addSubProject();
  }
  
  selected: number = 1;

  onClick(num: number)
  {
    this.selected = num;
  }

  openDialog(): void {
    const dialogRef = this.dialog.open<string>(NewTaskDialogComponent);

    dialogRef.closed.subscribe(result => {
      console.log('The dialog was closed')
    });
  }

  openAddSubprojectDialog(): void {
    const dialogRef = this.dialog.open(AddSubprojectDialogComponent, {
      width: '400px', 
    });

    dialogRef.closed.subscribe(result => {
      if(result)
      {
        console.log('The dialog was closed YES');
        this.childRefresh = !this.childRefresh; ////////////// problematicno
        this.loadingService.hideLoader();
      }
      else
      {
        console.log('The dialog was closed NO');
      }
    });
  }

 
  
}
