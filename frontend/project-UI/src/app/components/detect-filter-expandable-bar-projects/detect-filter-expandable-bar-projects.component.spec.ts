import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetectFilterExpandableBarProjectsComponent } from './detect-filter-expandable-bar-projects.component';

describe('DetectFilterExpandableBarProjectsComponent', () => {
  let component: DetectFilterExpandableBarProjectsComponent;
  let fixture: ComponentFixture<DetectFilterExpandableBarProjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetectFilterExpandableBarProjectsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetectFilterExpandableBarProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
