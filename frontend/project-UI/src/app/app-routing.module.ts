import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './pages/home/home.component'; // Replace with your HomeComponent
import { LoginComponent } from './pages/login/login.component'; // Replace with your LoginComponent
import { RegisterComponent } from './pages/register/register.component'; // Replace with your RegisterComponent
import { ProfileComponent } from './pages/profile/profile.component'; // Replace with your ProfileComponent
import { ProjectsComponent } from './pages/projects/projects.component'; // Replace with your ProjectsComponent
import { ProjectComponent } from './pages/project/project.component'; // Replace with your ProjectComponent
import { ProjectDetailsComponent } from './pages/project-details/project-details.component'; // Replace with your ProjectDetailsComponent
import { NewTaskComponent } from './pages/new-task/new-task.component'; // Replace with your NewTaskComponent
import { TaskDetailsComponent } from './pages/task-details/task-details.component'; // Replace with your TaskDetailsComponent
import { PeopleComponent } from './pages/people/people.component'; // Replace with your PeopleComponent
import { authGuard } from './pages/protected/auth.guard';

const routes: Routes = [
  {
    path: '', // Ako putanja nije specificirana, preusmerava na login
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login', // Ruta za login stranicu
    component: LoginComponent
  },
  {
    path: 'register', // Ruta za registraciju
    component: RegisterComponent
  },
  {
    path: 'home', // Osnovna ruta nakon prijave
    component: HomeComponent,
    canActivate: [authGuard] // Auth guard osigurava pristup
  },
  {
    path: 'projects', // Projekti, zaštićena ruta
    component: ProjectsComponent,
    canActivate: [authGuard] // Auth guard
  },
  {
    path: 'profile', // Profil, zaštićena ruta
    component: ProfileComponent,
    canActivate: [authGuard] // Auth guard
  },
  {
    path: 'projects/project/:id/details', // Detalji projekta, zaštićena ruta
    component: ProjectDetailsComponent,
    canActivate: [authGuard] // Auth guard
  },
  {
    path: 'projects/project/:id/newTask', // Novi zadatak, zaštićena ruta
    component: NewTaskComponent,
    canActivate: [authGuard] // Auth guard
  },
  {
    path: 'people', // People komponenta, zaštićena ruta
    component: PeopleComponent,
    canActivate: [authGuard] // Auth guard
  },
  {
    path: 'projects/project/:id', // Ruta za pojedinačni projekat
    component: ProjectComponent,
    canActivate: [authGuard] // Auth guard
  },
  {
    path: 'home/tasks/task/:id/details', // Detalji zadatka, zaštićena ruta
    component: TaskDetailsComponent,
    canActivate: [authGuard] // Auth guard
  },
  {
    path: '**', // Sve ostale rute preusmeravaju na login
    redirectTo: '/login'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
