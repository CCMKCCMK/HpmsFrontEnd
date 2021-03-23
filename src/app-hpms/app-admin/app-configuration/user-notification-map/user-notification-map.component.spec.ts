import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserNotificationMapComponent } from './user-notification-map.component';

describe('UserNotificationMapComponent', () => {
  let component: UserNotificationMapComponent;
  let fixture: ComponentFixture<UserNotificationMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserNotificationMapComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserNotificationMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
