import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleScreenPermissionComponent } from './role-screen-permission.component';

describe('RoleScreenPermissionComponent', () => {
  let component: RoleScreenPermissionComponent;
  let fixture: ComponentFixture<RoleScreenPermissionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoleScreenPermissionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RoleScreenPermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
