import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteBlockedTaskDialogComponent } from './delete-blocked-task-dialog.component';

describe('DeleteBlockedTaskDialogComponent', () => {
  let component: DeleteBlockedTaskDialogComponent;
  let fixture: ComponentFixture<DeleteBlockedTaskDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DeleteBlockedTaskDialogComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DeleteBlockedTaskDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
