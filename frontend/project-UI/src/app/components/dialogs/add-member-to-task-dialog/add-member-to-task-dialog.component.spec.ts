import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMemberToTaskDialogComponent } from './add-member-to-task-dialog.component';

describe('AddMemberToTaskDialogComponent', () => {
  let component: AddMemberToTaskDialogComponent;
  let fixture: ComponentFixture<AddMemberToTaskDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddMemberToTaskDialogComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddMemberToTaskDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
