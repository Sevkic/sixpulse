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
import { PeopleComponent } from './pages/people/people.component';
import { AuthGuard } from './pages/protected/auth.guard';
import { TaskListViewComponent } from './components/task-list-view/task-list-view.component';

import { AddSubprojectDialogComponent } from './components/dialogs/add-subproject-dialog/add-subproject-dialog.component';
import { OverviewComponent } from './pages/overview/overview.component';
import { NewProjectComponent } from './pages/new-project/new-project.component';

const routes: Routes = [
  {
    path: "",
    component: BaseComponent,
    children: [
      {
        path: "overview",
        component: OverviewComponent
      },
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
        path: "people",
        component: PeopleComponent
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
        path: "projects/project/:id/tasks",
        component: TaskListViewComponent
      },
      {
        path: "projects/newProject",
        component: NewProjectComponent,
        title: "New Project"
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
    path: "landing",
    component: LandingComponent,
    data: { title: "Landing" }
  },
  {
    path: "login",
    component: LoginComponent,
    data: { title: "Sign in" }
  },
  {
    path: "register",
    component: RegisterComponent,
    data: { title: "Register" }
  },
  {
    path: "",
    redirectTo: "/login",
    pathMatch: "full"
  },
  {
    path: "home",
    component: HomeComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: "",
        component: NavbarComponent,
        outlet: "header"
      }
    ]
  },
  {
    path: "projects",
    component: ProjectsComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "profile",
    component: ProfileComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "projects/project/:id/details",
    component: ProjectDetailsComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "projects/project/:id/newTask",
    component: NewTaskComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "projects/project/:id",
    component: ProjectComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "home/tasks/task/:id/details",
    component: TaskDetailsComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "overview",
    component: OverviewComponent,
  }
  // Dodajte ovde druge rute po potrebi
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }