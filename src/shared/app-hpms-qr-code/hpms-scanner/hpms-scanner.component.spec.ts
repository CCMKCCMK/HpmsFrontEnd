import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HpmsScannerComponent } from './hpms-scanner.component';

describe('HpmsScannerComponent', () => {
  let component: HpmsScannerComponent;
  let fixture: ComponentFixture<HpmsScannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HpmsScannerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HpmsScannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
