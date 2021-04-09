import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormPdfExportComponent } from './form-pdf-export.component';

describe('FormPdfExportComponent', () => {
  let component: FormPdfExportComponent;
  let fixture: ComponentFixture<FormPdfExportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormPdfExportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FormPdfExportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
