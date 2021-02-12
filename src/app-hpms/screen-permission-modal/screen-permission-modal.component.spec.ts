import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScreenPermissionModalComponent } from './screen-permission-modal.component';

describe('ScreenPermissionModalComponent', () => {
  let component: ScreenPermissionModalComponent;
  let fixture: ComponentFixture<ScreenPermissionModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ScreenPermissionModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ScreenPermissionModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
