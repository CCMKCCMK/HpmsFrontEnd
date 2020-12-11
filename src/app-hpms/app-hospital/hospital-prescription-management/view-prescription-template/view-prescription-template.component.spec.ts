import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewPrescriptionTemplateComponent } from './view-prescription-template.component';

describe('ViewPrescriptionTemplateComponent', () => {
  let component: ViewPrescriptionTemplateComponent;
  let fixture: ComponentFixture<ViewPrescriptionTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewPrescriptionTemplateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewPrescriptionTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
