import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserNotificationMapEntryComponent } from './user-notification-map-entry.component';

describe('UserNotificationMapEntryComponent', () => {
  let component: UserNotificationMapEntryComponent;
  let fixture: ComponentFixture<UserNotificationMapEntryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserNotificationMapEntryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserNotificationMapEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
