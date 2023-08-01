import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppLandingLayoutComponent } from './app-landing-layout.component';

describe('AppLandingLayoutComponent', () => {
  let component: AppLandingLayoutComponent;
  let fixture: ComponentFixture<AppLandingLayoutComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppLandingLayoutComponent]
    });
    fixture = TestBed.createComponent(AppLandingLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
