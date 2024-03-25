/* MODULES */
import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, HttpClientModule, HttpClientXsrfModule, provideHttpClient, withFetch } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { MaterialModule } from './material/material.module'; //<-- ovde importovati module iz Angular Material biblioteke
import { ReactiveFormsModule} from '@angular/forms';
import { faClock } from '@fortawesome/free-solid-svg-icons';

/* COMPONENTS */
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './pages/home/home.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { LoginComponent } from './pages/login/login.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { LandingComponent } from './pages/landing/landing.component';
import { RegisterComponent } from './pages/register/register.component';
import { BaseComponent } from './pages/base/base.component';
import { ProjectComponent } from './pages/project/project.component';
import { ProjectDetailsComponent } from './pages/project-details/project-details.component';
import { ListViewComponent } from './components/list-view/list-view.component';
import { BoardViewComponent } from './components/board-view/board-view.component';
import { TimelineViewComponent } from './components/timeline-view/timeline-view.component';
import { NewTaskDialogComponent } from './components/new-task-dialog/new-task-dialog.component'
import { DEFAULT_DIALOG_CONFIG } from '@angular/cdk/dialog';
import { provideNativeDateAdapter } from '@angular/material/core';
import { DetectFilterExpandableBarComponent } from './components/detect-filter-expandable-bar/detect-filter-expandable-bar.component';
import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { HttpClientInterceptor } from './http-client.interceptor';


@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HomeComponent,
    ProjectsComponent,
    LoginComponent,
    ProfileComponent,
    LandingComponent,
    RegisterComponent,
    BaseComponent,
    ProjectComponent,
    ProjectDetailsComponent,
    ListViewComponent,
    BoardViewComponent,
    TimelineViewComponent,
    DetectFilterExpandableBarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MaterialModule,
    ReactiveFormsModule,
    HttpClientModule,
    HttpClientXsrfModule.withOptions({
      cookieName: 'My-Xsrf-Cookie',
      headerName: 'My-Xsrf-Header',
    }),
    FontAwesomeModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpClientInterceptor, 
      // Implement HttpClientInterceptor to handle SSL errors
      multi: true
    },
    provideHttpClient(withFetch()), 
    // Enable fetch for HttpClient
  ],
  bootstrap: [AppComponent]
})
export class AppModule {constructor(library: FaIconLibrary) {
  library.addIcons(faClock);
} }
