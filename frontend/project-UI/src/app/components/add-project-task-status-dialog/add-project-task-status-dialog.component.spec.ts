import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddProjectTaskStatusDialogComponent } from './add-project-task-status-dialog.component';

describe('AddProjectTaskStatusDialogComponent', () => {
  let component: AddProjectTaskStatusDialogComponent;
  let fixture: ComponentFixture<AddProjectTaskStatusDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddProjectTaskStatusDialogComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddProjectTaskStatusDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
