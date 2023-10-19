import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaboratoryBillTemplateComponent } from './laboratory-bill-template.component';

describe('LaboratoryBillTemplateComponent', () => {
  let component: LaboratoryBillTemplateComponent;
  let fixture: ComponentFixture<LaboratoryBillTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LaboratoryBillTemplateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LaboratoryBillTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
