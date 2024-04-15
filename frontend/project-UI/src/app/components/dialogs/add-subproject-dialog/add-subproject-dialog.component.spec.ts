import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddSubprojectDialogComponent } from './add-subproject-dialog.component';

describe('AddSubprojectDialogComponent', () => {
  let component: AddSubprojectDialogComponent;
  let fixture: ComponentFixture<AddSubprojectDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddSubprojectDialogComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddSubprojectDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
