import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardWidgetCardComponent } from './dashboard-widget-card.component';

describe('DashboardWidgetCardComponent', () => {
  let component: DashboardWidgetCardComponent;
  let fixture: ComponentFixture<DashboardWidgetCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DashboardWidgetCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardWidgetCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
