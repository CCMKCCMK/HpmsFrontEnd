import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewDrugDosageComponent } from './view-drug-dosage.component';

describe('ViewDrugDosageComponent', () => {
  let component: ViewDrugDosageComponent;
  let fixture: ComponentFixture<ViewDrugDosageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewDrugDosageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewDrugDosageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
