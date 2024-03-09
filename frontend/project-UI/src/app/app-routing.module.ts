import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { LandingComponent } from './pages/landing/landing.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { BaseComponent } from './pages/base/base.component';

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
  },
  {
    path: "profile",
    component: ProfileComponent,
    title: "Profile"
  },
  {
    path: "projects",
    component: ProjectsComponent,
    title: "Projects"
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
