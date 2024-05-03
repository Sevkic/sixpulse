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
    path: '', // Redirect to login if empty path
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login', // Login route
    component: LoginComponent
  },
  {
    path: 'home', // Protected route (HomeComponent)
    component: HomeComponent,
    canActivate: [authGuard]
  },
  {
    path: 'projects', // Protected route (ProjectsComponent)
    component: ProjectsComponent,
    canActivate: [authGuard]
  },
  {
    path: 'projects/:projectId', // Protected route with dynamic parameter (ProjectComponent)
    component: ProjectComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'details', // Nested route (ProjectDetailsComponent)
        component: ProjectDetailsComponent
      },
      {
        path: 'newTask', // Nested route (NewTaskComponent)
        component: NewTaskComponent
      }
    ]
  },
  {
    path: 'profile', // Protected route (ProfileComponent)
    component: ProfileComponent,
    canActivate: [authGuard]
  },
  {
    path: 'people', // Protected route (PeopleComponent)
    component: PeopleComponent,
    canActivate: [authGuard]
  },
  {
    path: 'register', // Registration route (optional)
    component: RegisterComponent
  },
  {
    path: '**', // Wildcard route for unknown paths
    redirectTo: '/login'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
