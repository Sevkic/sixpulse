import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddBlockedByTaskDialogComponent } from './add-blocked-by-task-dialog.component';

describe('AddBlockedByTaskDialogComponent', () => {
  let component: AddBlockedByTaskDialogComponent;
  let fixture: ComponentFixture<AddBlockedByTaskDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddBlockedByTaskDialogComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddBlockedByTaskDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
