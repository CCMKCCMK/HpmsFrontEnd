import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HpmsNavbarComponent } from './hpms.navbar.component';

describe('NavbarComponent', () => {
  let component: HpmsNavbarComponent;
  let fixture: ComponentFixture<HpmsNavbarComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [HpmsNavbarComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HpmsNavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
