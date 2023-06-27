import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseSheetUploadComponent } from './case-sheet-upload.component';

describe('CaseSheetUploadComponent', () => {
  let component: CaseSheetUploadComponent;
  let fixture: ComponentFixture<CaseSheetUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CaseSheetUploadComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CaseSheetUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
