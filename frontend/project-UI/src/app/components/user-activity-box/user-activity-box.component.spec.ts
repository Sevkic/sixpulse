import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserActivityBoxComponent } from './user-activity-box.component';

describe('UserActivityBoxComponent', () => {
  let component: UserActivityBoxComponent;
  let fixture: ComponentFixture<UserActivityBoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserActivityBoxComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UserActivityBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
