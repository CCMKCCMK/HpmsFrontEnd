import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewMedicalBillTemplateComponent } from './view-medical-bill-template.component';

describe('ViewMedicalBillTemplateComponent', () => {
  let component: ViewMedicalBillTemplateComponent;
  let fixture: ComponentFixture<ViewMedicalBillTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewMedicalBillTemplateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewMedicalBillTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
