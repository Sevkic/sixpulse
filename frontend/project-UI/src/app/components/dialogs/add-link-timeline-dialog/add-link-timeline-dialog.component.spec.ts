import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddLinkTimelineDialogComponent } from './add-link-timeline-dialog.component';

describe('AddLinkTimelineDialogComponent', () => {
  let component: AddLinkTimelineDialogComponent;
  let fixture: ComponentFixture<AddLinkTimelineDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddLinkTimelineDialogComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddLinkTimelineDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
