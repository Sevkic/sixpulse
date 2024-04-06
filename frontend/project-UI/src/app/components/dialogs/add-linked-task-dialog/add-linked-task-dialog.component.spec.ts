import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddLinkedTaskDialogComponent } from './add-linked-task-dialog.component';

describe('AddLinkedTaskDialogComponent', () => {
  let component: AddLinkedTaskDialogComponent;
  let fixture: ComponentFixture<AddLinkedTaskDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddLinkedTaskDialogComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddLinkedTaskDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
