import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HpmsDashboardViewComponent } from './hpms-dashboard-view.component';

describe('HpmsDashboardViewComponent', () => {
  let component: HpmsDashboardViewComponent;
  let fixture: ComponentFixture<HpmsDashboardViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HpmsDashboardViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HpmsDashboardViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
