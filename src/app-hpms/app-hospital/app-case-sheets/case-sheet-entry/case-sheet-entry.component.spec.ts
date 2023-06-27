import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseSheetEntryComponent } from './case-sheet-entry.component';

describe('CaseSheetEntryComponent', () => {
  let component: CaseSheetEntryComponent;
  let fixture: ComponentFixture<CaseSheetEntryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CaseSheetEntryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CaseSheetEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
