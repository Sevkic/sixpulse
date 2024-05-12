import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditProjectTaskStatusDialogComponent } from './edit-project-task-status-dialog.component';

describe('EditProjectTaskStatusDialogComponent', () => {
  let component: EditProjectTaskStatusDialogComponent;
  let fixture: ComponentFixture<EditProjectTaskStatusDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditProjectTaskStatusDialogComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditProjectTaskStatusDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
