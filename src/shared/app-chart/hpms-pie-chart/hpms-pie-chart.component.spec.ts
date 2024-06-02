import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HpmsPieChartComponent } from './hpms-pie-chart.component';

describe('HpmsPieChartComponent', () => {
  let component: HpmsPieChartComponent;
  let fixture: ComponentFixture<HpmsPieChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HpmsPieChartComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HpmsPieChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
