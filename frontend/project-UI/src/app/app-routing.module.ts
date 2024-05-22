import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ProjectComponent } from './pages/project/project.component';
import { ProjectDetailsComponent } from './pages/project-details/project-details.component';
import { NewTaskComponent } from './pages/new-task/new-task.component';
import { TaskDetailsComponent } from './pages/task-details/task-details.component';
import { PeopleComponent } from './pages/people/people.component';
import { authGuard } from './pages/protected/auth.guard';
import { LandingComponent } from './pages/landing/landing.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { GlobalRole, ProjectRole } from './models/enums';
import { NewProjectComponent } from './pages/new-project/new-project.component';
import { OverviewComponent } from './pages/overview/overview.component';
import { UserPageComponent } from './pages/user-page/user-page.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/landing',
    pathMatch: 'full'
  },
  {
    path:'landing', // Ruta za landing page
    component:LandingComponent
    /*
    canActivate: [authGuard], // Auth guard osigurava pristup
    data: { alreadyLoggedIn: [1] }
    */
  },
  {
    path: 'login', // Ruta za login stranicu
    component: LoginComponent
    /*
    canActivate: [authGuard], // Auth guard osigurava pristup
    data: { alreadyLoggedIn: [2] }
    */
  },
  {
    path: 'home', // Osnovna ruta nakon prijave
    component: HomeComponent,
    canActivate: [authGuard], // Auth guard osigurava pristup
    //data: { globalPermissions: [GlobalRole.BASIC_USER, GlobalRole.PROJECT_MANAGER] }
  },
  {
    path: 'projects', // Projekti, zaštićena ruta
    component: ProjectsComponent,
    canActivate: [authGuard], // Auth guard
    //data: { globalPermissions: [GlobalRole.BASIC_USER, GlobalRole.PROJECT_MANAGER] }
  },
  {
    path: 'profile', // Profil, zaštićena ruta
    component: ProfileComponent,
    canActivate: [authGuard] // Auth guard
  },
  {
    path: 'user/:id',
    component: UserPageComponent,
    canActivate: [authGuard] // Auth guard

  },
  {
    path: 'projects/newProject', // Projekti, zaštićena ruta
    component: NewProjectComponent,
    canActivate: [authGuard], // Auth guard
    //data: { globalPermissions: [GlobalRole.PROJECT_MANAGER] }
  },
  {
    path: 'projects/project/:id/details', // Detalji projekta, zaštićena ruta
    component: ProjectDetailsComponent,
    canActivate: [authGuard], // Auth guard
    //data: { projectPermissions: [ProjectRole.BASIC_USER, ProjectRole.PROJECT_MANAGER] }
  },
  {
    path: 'projects/project/:id/newTask', // Novi zadatak, zaštićena ruta
    component: NewTaskComponent,
    canActivate: [authGuard], // Auth guard
    //data: { projectPermissions: [ProjectRole.PROJECT_MANAGER] }
  },
  {
    path: 'people', // People komponenta, zaštićena ruta
    component: PeopleComponent,
    canActivate: [authGuard], // Auth guard
    //data: { globalPermissions: [GlobalRole.ADMIN] }
  },
  {
    path: 'projects/project/:id', // Ruta za pojedinačni projekat
    component: ProjectComponent,
    canActivate: [authGuard], // Auth guard
    //data: { projectPermissions: [ProjectRole.BASIC_USER, ProjectRole.PROJECT_MANAGER] }
  },
  {
    path: 'projects/project/:projectId/tasks/task/:id/details', // Detalji zadatka, zaštićena ruta
    component: TaskDetailsComponent,
    canActivate: [authGuard], // Auth guard
    //data: { projectPermissions: [ProjectRole.BASIC_USER, ProjectRole.PROJECT_MANAGER] }
  },
  {
    path: "overview",
    component: OverviewComponent,
    canActivate: [authGuard]
  },
  {
    path: '**',
    component: NotFoundComponent,
  },
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
