import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseSheetMultipleEntryComponent } from './case-sheet-multiple-entry.component';

describe('CaseSheetMultipleEntryComponent', () => {
  let component: CaseSheetMultipleEntryComponent;
  let fixture: ComponentFixture<CaseSheetMultipleEntryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CaseSheetMultipleEntryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CaseSheetMultipleEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
