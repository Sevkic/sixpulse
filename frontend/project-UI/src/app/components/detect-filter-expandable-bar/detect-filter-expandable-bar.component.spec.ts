import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetectFilterExpandableBarComponent } from './detect-filter-expandable-bar.component';

describe('DetectFilterExpandableBarComponent', () => {
  let component: DetectFilterExpandableBarComponent;
  let fixture: ComponentFixture<DetectFilterExpandableBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetectFilterExpandableBarComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetectFilterExpandableBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
