import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserScreenPermissionComponent } from './user-screen-permission.component';

describe('UserScreenPermissionComponent', () => {
  let component: UserScreenPermissionComponent;
  let fixture: ComponentFixture<UserScreenPermissionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserScreenPermissionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserScreenPermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
