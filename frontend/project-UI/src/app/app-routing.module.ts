import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './pages/home/home.component';
import { ProfileComponent } from './pages/profile/profile.component';

const routes: Routes = [
  {
    path: "",
    component: HomeComponent, 
    children: [
      {
        path: "", 
        component: NavbarComponent,
        outlet: "header"
      }
    ]
  },
  {path: 'profile', component: ProfileComponent, children: [{path: '', component: NavbarComponent,outlet: "profile"}]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
