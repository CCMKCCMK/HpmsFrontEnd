import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThermalPrintLayoutComponent } from './thermal-print-layout.component';

describe('ThermalPrintLayoutComponent', () => {
  let component: ThermalPrintLayoutComponent;
  let fixture: ComponentFixture<ThermalPrintLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ThermalPrintLayoutComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThermalPrintLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
