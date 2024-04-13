import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { LandingComponent } from './pages/landing/landing.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ProjectComponent } from './pages/project/project.component';
import { BaseComponent } from './pages/base/base.component';
import { ProjectDetailsComponent } from './pages/project-details/project-details.component';
import { ListViewComponent } from './components/list-view/list-view.component';
import { BoardViewComponent } from './components/board-view/board-view.component';
import { TimelineViewComponent } from './components/timeline-view/timeline-view.component';
import { NewTaskComponent } from './pages/new-task/new-task.component';
import { TaskDetailsComponent } from './pages/task-details/task-details.component';
import { AddSubprojectDialogComponent } from './components/dialogs/add-subproject-dialog/add-subproject-dialog.component';

const routes: Routes = [
  {
    path: "",
    component: BaseComponent,
    children: [
      {
        path: "home",
        component: HomeComponent
      },
      {
        path: "projects",
        component: ProjectsComponent
      },
      {
        path: "profile",
        component: ProfileComponent
      },
      {
        path: "projects/project/:id/details",
        component: ProjectDetailsComponent
      },
      {
        path: "projects/project/:id/newTask",
        component: NewTaskComponent
      },
      {
        path: "projects/project/:id",
        component: ProjectComponent
      },
      {
        path: "projects",
        component: ProjectsComponent,
        title: "Projects"
      },
      {
        path: "home/tasks/task/:id/details",
        component: TaskDetailsComponent
      },
      {
        path: "projects/project/:id",
        component: AddSubprojectDialogComponent
      },
      {
        path: "projects/project/:id/add-subproject",
        component: AddSubprojectDialogComponent
      }
    ]
  },
  {
    path: "login",
    component: LoginComponent,
    title: "Sign in",
  },
  {
    path: "home",
    component: HomeComponent, 
    title: "Home page",
    children: [
      {
        path: "", 
        component: NavbarComponent,
        outlet: "header"
      }
    ]
  },
  {
    path: "register",
    component: RegisterComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
