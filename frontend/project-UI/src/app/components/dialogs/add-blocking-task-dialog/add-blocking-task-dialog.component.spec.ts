import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddBlockingTaskDialogComponent } from './add-blocking-task-dialog.component';

describe('AddBlockingTaskDialogComponent', () => {
  let component: AddBlockingTaskDialogComponent;
  let fixture: ComponentFixture<AddBlockingTaskDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddBlockingTaskDialogComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddBlockingTaskDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
