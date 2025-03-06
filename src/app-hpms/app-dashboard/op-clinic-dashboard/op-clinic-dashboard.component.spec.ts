import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpClinicDashboardComponent } from './op-clinic-dashboard.component';

describe('OpClinicDashboardComponent', () => {
  let component: OpClinicDashboardComponent;
  let fixture: ComponentFixture<OpClinicDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OpClinicDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpClinicDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
