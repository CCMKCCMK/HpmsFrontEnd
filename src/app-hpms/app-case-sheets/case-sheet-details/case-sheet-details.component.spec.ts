import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaseSheetDetailsComponent } from './case-sheet-details.component';

describe('CaseSheetDetailsComponent', () => {
  let component: CaseSheetDetailsComponent;
  let fixture: ComponentFixture<CaseSheetDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CaseSheetDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CaseSheetDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
