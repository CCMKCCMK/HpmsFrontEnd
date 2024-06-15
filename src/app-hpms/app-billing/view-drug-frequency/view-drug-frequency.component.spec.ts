import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewDrugFrequencyComponent } from './view-drug-frequency.component';

describe('ViewDrugFrequencyComponent', () => {
  let component: ViewDrugFrequencyComponent;
  let fixture: ComponentFixture<ViewDrugFrequencyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewDrugFrequencyComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewDrugFrequencyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
