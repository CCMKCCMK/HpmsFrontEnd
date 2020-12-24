import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewLaboratoryBillTemplateComponent } from './view-laboratory-bill-template.component';

describe('ViewLaboratoryBillTemplateComponent', () => {
  let component: ViewLaboratoryBillTemplateComponent;
  let fixture: ComponentFixture<ViewLaboratoryBillTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewLaboratoryBillTemplateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewLaboratoryBillTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
