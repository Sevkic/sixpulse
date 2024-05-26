/* MODULES */
import { Input, NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { MaterialModule } from './material/material.module'; //<-- ovde importovati module iz Angular Material biblioteke
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { faClock } from '@fortawesome/free-solid-svg-icons';
import { NgxFileDropModule } from 'ngx-file-drop';
import { DraggableModule } from './directives/draggable/draggable.module';
import { OverlayModule } from '@angular/cdk/overlay';
import { ChartModule } from 'angular-highcharts';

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
import { ProjectComponent } from './pages/project/project.component';
import { ProjectDetailsComponent } from './pages/project-details/project-details.component';
import { ListViewComponent } from './components/list-view/list-view.component';
import { BoardViewComponent } from './components/board-view/board-view.component';
import { TimelineViewComponent } from './components/timeline-view/timeline-view.component';
import { NewTaskDialogComponent } from './components/new-task-dialog/new-task-dialog.component'
import { DEFAULT_DIALOG_CONFIG, DialogRef } from '@angular/cdk/dialog';
import { provideNativeDateAdapter } from '@angular/material/core';
import { DetectFilterExpandableBarComponent } from './components/detect-filter-expandable-bar/detect-filter-expandable-bar.component';
import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { HTTP_INTERCEPTORS, HttpBackend, HttpClient, HttpClientModule, provideHttpClient, withFetch } from '@angular/common/http';


import { NewTaskComponent } from './pages/new-task/new-task.component';
import { TaskDetailsComponent } from './pages/task-details/task-details.component';
import { LoaderComponent } from './components/loader/loader.component';
import { BrowserAnimationsModule, provideAnimations } from '@angular/platform-browser/animations';
import { ToastrModule, provideToastr } from 'ngx-toastr';
import { CommonModule, DatePipe } from '@angular/common';
import { NewTodoDialogComponent } from './components/dialogs/new-todo-dialog/new-todo-dialog.component';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { AddMemberToTaskDialogComponent } from './components/dialogs/add-member-to-task-dialog/add-member-to-task-dialog.component';
import { AddBlockedByTaskDialogComponent } from './components/dialogs/add-blocked-by-task-dialog/add-blocked-by-task-dialog.component';
import { AddBlockingTaskDialogComponent } from './components/dialogs/add-blocking-task-dialog/add-blocking-task-dialog.component';
import { AddLinkedTaskDialogComponent } from './components/dialogs/add-linked-task-dialog/add-linked-task-dialog.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { GANTT_GLOBAL_CONFIG, GanttLinkLineType, NgxGanttModule } from '@worktile/gantt';
import { DeleteBlockedTaskDialogComponent } from './components/dialogs/delete-blocked-task-dialog/delete-blocked-task-dialog.component';
import { PeopleComponent } from './pages/people/people.component';
import { AddUserDialogComponent } from './components/dialogs/add-user-dialog/add-user-dialog.component';
import { TaskListViewComponent } from './components/task-list-view/task-list-view.component';



import { EditTaskDialogComponent } from './components/dialogs/edit-task-dialog/edit-task-dialog.component';
import { AddSubprojectDialogComponent } from './components/dialogs/add-subproject-dialog/add-subproject-dialog.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { DetectFilterExpandableBarProjectsComponent } from './components/detect-filter-expandable-bar-projects/detect-filter-expandable-bar-projects.component';
import { DropdownModule } from 'primeng/dropdown';
import { InviteMemberDialogComponent } from './components/invite-member-dialog/invite-member-dialog.component';
import { NewProjectComponent } from './pages/new-project/new-project.component';
import { PaginatorModule } from 'primeng/paginator';
import { TaskAddedDialogComponent } from './components/task-added-dialog/task-added-dialog.component';

import { OverlayPanelModule } from 'primeng/overlaypanel';
import { ButtonModule } from 'primeng/button';
import { ListboxModule } from 'primeng/listbox';
import { TabViewModule } from 'primeng/tabview';

import { OverviewComponent } from './pages/overview/overview.component';
import { ChartComponent } from './components/chart/chart.component';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { AddLinkTimelineDialogComponent } from './components/dialogs/add-link-timeline-dialog/add-link-timeline-dialog.component';
import { DialogModule } from 'primeng/dialog';
import { ColorPickerModule } from 'primeng/colorpicker';
import { EditProjectTaskStatusDialogComponent } from './components/dialogs/edit-project-task-status-dialog/edit-project-task-status-dialog.component';
import { ConfirmDeleteDialogComponent } from './components/dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { UserActivityBoxComponent } from './components/user-activity-box/user-activity-box.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { UserPageComponent } from './pages/user-page/user-page.component';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';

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
    ProjectComponent,
    ProjectDetailsComponent,
    ListViewComponent,
    BoardViewComponent,
    TimelineViewComponent,
    DetectFilterExpandableBarComponent,
    NewTaskComponent,
    TaskDetailsComponent,
    LoaderComponent,
    NewTodoDialogComponent,
    AddMemberToTaskDialogComponent,
    AddBlockedByTaskDialogComponent,
    AddBlockingTaskDialogComponent,
    AddLinkedTaskDialogComponent,
    DeleteBlockedTaskDialogComponent,
    PeopleComponent,
    AddUserDialogComponent,
    EditTaskDialogComponent,
    DetectFilterExpandableBarProjectsComponent,
    EditTaskDialogComponent,
    TaskListViewComponent,
    AddSubprojectDialogComponent,
    InviteMemberDialogComponent,
    NewProjectComponent,
    TaskAddedDialogComponent,
    AddLinkTimelineDialogComponent,
    EditProjectTaskStatusDialogComponent,
    ConfirmDeleteDialogComponent,
    OverviewComponent,
    ChartComponent,
    UserActivityBoxComponent,
    NotFoundComponent,
    UserPageComponent
  ],
  imports: [
    CommonModule,
    BrowserModule,
    AppRoutingModule,
    MaterialModule,
    ReactiveFormsModule,
    FormsModule,
    FontAwesomeModule,
    HttpClientModule,
    FontAwesomeModule,
    HttpClientModule,
    NgxFileDropModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot(),
    MatTooltipModule,
    NgxGanttModule,
    HttpClientModule,
    DraggableModule,
    FormsModule,
    AccordionModule,
    TableModule,
    ChartModule,
    PaginatorModule,
    DropdownModule,
    PaginatorModule,
    MatDialogModule,
    OverlayPanelModule,
    ButtonModule,
    ListboxModule,
    TabViewModule,
    MatIconModule,
    MatChipsModule,
    DialogModule,
    ColorPickerModule,
    AvatarModule,
    AvatarGroupModule
  ],
  providers: [
    provideClientHydration(),
    provideAnimationsAsync(),
    provideHttpClient(withFetch()),
    provideAnimations(),
    provideToastr(),
    { provide: DEFAULT_DIALOG_CONFIG, useValue: { hasBackdrop: true } },
    { provide: MAT_DIALOG_DATA, useValue: {} },
    { provide: DialogRef, useValue: {} },
    { provide: GANTT_GLOBAL_CONFIG, useValue: {
      dateFormat: {
        yearQuarter: `QQQ 'of' yyyy`,
        month: 'LLLL',
        week: 'LLLL',
        yearWeek: 'LLLL',
        yearMonth: `LLLL yyyy`,
        year: 'yyyy',
      },
      linkOptions: {
        lineOption: GanttLinkLineType.curve,
        showArrow: true
      }}
    },
    AddSubprojectDialogComponent,
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
    constructor(library: FaIconLibrary) {
      library.addIcons(faClock);
    }
}
