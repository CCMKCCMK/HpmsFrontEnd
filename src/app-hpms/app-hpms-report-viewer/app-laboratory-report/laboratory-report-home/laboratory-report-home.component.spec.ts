import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaboratoryReportHomeComponent } from './laboratory-report-home.component';

describe('LaboratoryReportHomeComponent', () => {
  let component: LaboratoryReportHomeComponent;
  let fixture: ComponentFixture<LaboratoryReportHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LaboratoryReportHomeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LaboratoryReportHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
